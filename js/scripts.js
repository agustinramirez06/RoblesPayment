document.addEventListener('DOMContentLoaded', function() {
  const form = document.getElementById('paymentForm');
  const nombreInput = document.getElementById('nombre');
  const empresaSelect = document.getElementById('empresa');
  const importeInput = document.getElementById('importe');
  const paymentMethods = document.querySelectorAll('.payment-method');
  const formStep = document.getElementById('formStep');
  const loadingStep = document.getElementById('loadingStep');
  const successStep = document.getElementById('successStep');
  const acceptBtn = document.getElementById('acceptBtn');
  const paymentSummary = document.getElementById('paymentSummary');

  let selectedMethod = 'visa';
  let formDataCache = {};

  paymentMethods.forEach(btn => {
    btn.addEventListener('click', function() {
      paymentMethods.forEach(b => b.classList.remove('active'));
      this.classList.add('active');
      selectedMethod = this.dataset.method;
    });
  });

  form.addEventListener('submit', async function(e) {
    e.preventDefault();

    const nombre = nombreInput.value.trim();
    const empresa = empresaSelect.value;
    const importe = importeInput.value;

    if (!nombre  || !empresa || !importe) {
      alert('Por favor completa todos los campos');
      return;
    }

    formDataCache = {
      nombre,
      empresa,
      importe: parseFloat(importe),
      metodo: selectedMethod,
      fecha: new Date().toLocaleString('es-ES')
    };

    showStep('loading');

    // Simula un proceso de pago sin backend
    setTimeout(() => {
      showSuccessPage();
    }, 2500);
  });

  acceptBtn.addEventListener('click', function() {
    resetForm();
    showStep('form');
  });

  function showStep(step) {
    formStep.classList.remove('active');
    loadingStep.classList.remove('active');
    successStep.classList.remove('active');

    if (step === 'form') {
      formStep.classList.add('active');
    } else if (step === 'loading') {
      loadingStep.classList.add('active');
    } else if (step === 'success') {
      successStep.classList.add('active');
    }
  }

  function showSuccessPage() {
    const empresaLabel = empresaSelect.options[empresaSelect.selectedIndex].text;

    paymentSummary.innerHTML = `
      <div class="summary-row">
        <span>Nombre:</span>
        <span>${formDataCache.nombre}</span>
      </div>
      <div class="summary-row">
        <span>Empresa:</span>
        <span>${empresaLabel}</span>
      </div>
      <div class="summary-row">
        <span>Método:</span>
        <span>${formDataCache.metodo === 'visa' ? 'VISA' : 'Mastercard'}</span>
      </div>
      <div class="summary-row total">
        <span>Importe:</span>
        <span>$${formDataCache.importe.toFixed(2)}</span>
      </div>
    `;

    showStep('success');
  }

  function resetForm() {
    form.reset();
    selectedMethod = 'visa';
    paymentMethods.forEach(btn => btn.classList.remove('active'));
    paymentMethods[0].classList.add('active');
    formDataCache = {};
  }

  async function loadEmpresasFromCSV() {
    const csvUrl = 'https://docs.google.com/spreadsheets/d/e/2PACX-1vQmq-hn5gkCa4V5Aw_J8Kwux0lRdR5NGS4mxx5FIkYHNm-_tm8aQSWCBWD3_bD7Sz6dJ0AmyuDKz2RV/pub?gid=0&single=true&output=csv';
    try {
      const response = await fetch(csvUrl);
      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }
      const csvText = await response.text();
      const lines = csvText.replace(/\r/g, '').split('\n').filter(line => line.trim() !== '');

      if (lines.length < 2) {
        return;
      }

      const headers = lines[0].split(',').map(header => header.trim());
      const empresas = [];

      for (let i = 1; i < lines.length; i++) {
        const values = lines[i].split(',').map(value => value.trim());
        if (values.length === headers.length) {
          const empresa = {};
          headers.forEach((header, index) => {
            empresa[header] = values[index];
          });
          empresas.push(empresa);
        }
      }

      const empresasVigentes = empresas.filter(emp => emp.vigente && emp.vigente.toLowerCase() === 'si');

      const empresaSelect = document.getElementById('empresa');
      empresaSelect.innerHTML = '<option value="">Seleccione la empresa a pagar</option>';

      empresasVigentes.forEach(emp => {
        const option = document.createElement('option');
        option.value = emp.ID_Empresa;
        option.textContent = emp.Nombre;
        empresaSelect.appendChild(option);
      });

    } catch (error) {
      console.error('ERROR durante la carga o parseo del CSV:', error);
      alert('No se pudieron cargar las empresas. Por favor, inténtalo de nuevo más tarde.');
    }
  }

  // Cargar empresas al iniciar
  loadEmpresasFromCSV();
});
