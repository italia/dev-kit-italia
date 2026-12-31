function formDataToObject(fd) {
  const obj = {};

  for (const [key, value] of fd.entries()) {
    if (obj[key] !== undefined) {
      // Se la key esiste già → trasformala in array
      if (!Array.isArray(obj[key])) {
        obj[key] = [obj[key]];
      }
      obj[key].push(value);
    } else {
      obj[key] = value;
    }
  }

  return obj;
}

const handleSubmit = (e) => {
  e.preventDefault();

  const formData = new FormData(document.getElementById('form'));
  const data = formDataToObject(formData);

  console.log(data);
  // Handle form submission logic here
  /*
  Per i campi di tipo checkbox multiple (stesso [name] e valori delle checkbox diversi),
  il valore si ottiene con formData.getAll(field_name) dove field_name è il valore dell'attributo [name] delle checkbox
  */
};

document.addEventListener('DOMContentLoaded', () => {
  // form basica, con validazione del browser
  const form = document.getElementById('form');
  form.addEventListener('submit', handleSubmit);

  // form con validazione custom con JustValidate

  const fmc = document.querySelector('#form-custom-validation');

  // Inizializziamo JustValidate senza selettore, passando il form element
  const validate = new JustValidate(fmc);

  // Funzione helper per leggere valore da <it-input>
  const getItInputValue = (selector) => {
    const el = fmc.querySelector(selector);
    return el?.value || ''; // .value dovrebbe essere esposto dal tuo componente
  };
  const getItCheckboxValue = (selector) => {
    const el = fmc.querySelector(selector);
    return el?.checked || false; // .checked dovrebbe essere esposto dal tuo componente
  };

  // Aggiungiamo regole
  validate
    .addField('it-input[id="email"]', [
      {
        rule: 'required',
        errorMessage: 'Email obbligatoria',
      },
      {
        validator: () => {
          const value = getItInputValue('it-input[id="email"]');
          return /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/.test(value);
        },
        errorMessage: 'Formato email non valido',
      },
    ])
    .addField('it-input[id="messaggio"]', [
      {
        validator: () => {
          const value = getItInputValue('it-input[id="messaggio"]');
          return value.length > 10;
        },
        errorMessage: 'Inserire almeno 10 caratteri',
      },
    ])
    .addField(
      'it-checkbox[id="privacy"]',
      [
        {
          validator: () => {
            const value = getItCheckboxValue('it-checkbox[id="privacy"]');
            return value;
          },
          errorMessage: "L'accettazione della privacy è obbligatoria",
        },
      ],
      {
        events: ['it-change'], // 👈 FORZA l’ascolto sul change
      },
    )
    .addField(
      'it-checkbox-group[id="animali-ext"]',
      [
        {
          validator: () => {
            const value = getItInputValue('it-checkbox-group[id="animali-ext"]');
            return value.length > 0;
          },
          errorMessage: 'Scegli almeno un animale',
        },
      ],
      {
        events: ['it-change'], // 👈 FORZA l’ascolto sul change
      },
    )
    .addField(      'it-transfer[id="transfer-ext"]',
      [
        {
          validator: () => {
            const el = fmc.querySelector('it-transfer[id="transfer-ext"]');
            try {
              return JSON.parse(el?.value || '[]').length > 0;
            } catch {
              return false;
            }
          },
          errorMessage: 'Sposta almeno un elemento nella lista destinazione',
        },
      ],
      {
        events: ['it-change'],
      },
    )
    .addField(      'it-autocomplete[id="autocomplete-regione"]',
      [
        {
          rule: 'required',
          errorMessage: 'Email obbligatoria',
        },
        {
          validator: () => {
            const value = getItInputValue('it-autocomplete[id="autocomplete-regione"]');
            return value.trim() !== '';
          },
          errorMessage: 'Seleziona una regione',
        },
      ],
      {
        events: ['it-change'], // 👈 FORZA l’ascolto sul change
      },    )
    .addField(
      'it-upload[id="allegati-custom"]',
      [
        {
          validator: () => {
            const el = fmc.querySelector('it-upload[id="allegati-custom"]');
            return Array.isArray(el?.files) && el.files.length > 0;
          },
          errorMessage: 'Carica almeno un file',
        },
      ],
      {
        events: ['it-change'],
      },
    )
    .addField(
      'it-upload-avatar[id="avatar-custom"]',
      [
        {
          validator: () => {
            const el = fmc.querySelector('it-upload-avatar[id="avatar-custom"]');
            return el?._currentFile != null;
          },
          errorMessage: 'Seleziona una foto profilo',
        },
      ],
      {
        events: ['it-change'],
      },
    )
    .addField(
      'it-upload-drag-drop[id="documento-custom"]',
      [
        {
          validator: () => {
            const el = fmc.querySelector('it-upload-drag-drop[id="documento-custom"]');
            return el?._currentFile != null;
          },
          errorMessage: 'Carica un documento',
        },
      ],
      {
        events: ['it-change'],
      },    );

  validate.onValidate((props) => {
    const { fields } = props;

    // Rimuovi TUTTI i messaggi creati da JustValidate (questi sono quelli prima del bottone submit)
    document.querySelectorAll('.just-validate-error-label').forEach((el) => el.remove());
    // aggiorna il Web Component
    Object.keys(fields).forEach((k) => {
      const f = fields[k];
      const wc = f.elem;
      if (wc) {
        wc.validationText = f.isValid ? '' : f.errorMessage;
      }
    });
  });

  // onSuccess parte a validazione finita, solo se tutti i campi sono validi.
  // Non leggere validate.isValid in un listener di submit: contiene ancora l'esito della validazione precedente.
  validate.onSuccess((event) => {
    event?.preventDefault();
    console.log('Form valido!');
    // gestire qui il submit della form
    // fetch('/submit', { method: 'POST', body: new FormData(fmc) })
  });
});
