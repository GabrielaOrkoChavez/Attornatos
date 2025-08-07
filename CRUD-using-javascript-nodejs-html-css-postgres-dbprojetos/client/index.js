document.addEventListener('DOMContentLoaded', function () {

  fetch('http://localhost:3000/getAll')
    .then((response) => response.json())
    .then((data) => loadHTMLTable(data['data']));

  document.querySelector('table tbody').addEventListener('click', function (event) {
    if (event.target.className === 'delete-row-btn') {
      deleteRowById(event.target.dataset.id);
    }
    if (event.target.className === 'edit-row-btn') {
      handleEditRow(event.target.dataset.id);
    }
  });

  document.getElementById('search-btn').onclick = function () {
    const searchValue = document.getElementById('search-input').value;
    fetch('http://localhost:3000/search/' + searchValue)
      .then((response) => response.json())
      .then((data) => loadHTMLTable(data['data']));
  };

  document.getElementById('add-btn').onclick = function () {
    const oab = document.getElementById('oab-input').value;
    const cliente = document.getElementById('cliente-input').value;
    const status = document.getElementById('status-input').value;
    const numeroprocesso = document.getElementById('numeroprocesso-input').value;
    const dataabertura = document.getElementById('dataabertura-input').value;

    document.getElementById('oab-input').value = "";
    document.getElementById('cliente-input').value = "";
    document.getElementById('status-input').value = "";
    document.getElementById('numeroprocesso-input').value = "";
    document.getElementById('dataabertura-input').value = "";

    fetch('http://localhost:3000/insert', {
      headers: { 'Content-type': 'application/json' },
      method: 'POST',
      body: JSON.stringify({
        oab: oab,
        cliente: cliente,
        status: status,
        numeroprocesso: numeroprocesso,
        dataabertura: dataabertura,
      }),
    })
      .then((response) => response.json())
      .then((data) => {
        insertRowIntoTable(data['data']);
        location.reload();
      });
  };

  document.getElementById('update-btn').onclick = function () {
    const updateoab = document.getElementById('update-oab-input').value;
    const updatecliente = document.getElementById('update-cliente-input').value;
    const updatestatus = document.getElementById('update-status-input').value;
    const updatenumeroprocesso = document.getElementById('update-numeroprocesso-input').value;
    const updatedataabertura = document.getElementById('update-dataabertura-input').value;
    const id = document.getElementById('update-btn').dataset.id; 
    fetch('http://localhost:3000/update', {
      method: 'PATCH',
      headers: { 'Content-type': 'application/json' },
      body: JSON.stringify({
        
        id: id,
        oab: updateoab,
        cliente: updatecliente,
        status: updatestatus,
        numeroprocesso: updatenumeroprocesso,
        dataabertura: updatedataabertura,
      }),
    })
      .then((response) => response.json())
      .then((data) => {
        if (data.success) {
          location.reload();
        }
      });

    document.getElementById('modal').style.display = 'none';
  };


  document.getElementById('close-modal-btn').onclick = function () {
    document.getElementById('modal').style.display = 'none';
  };
});


function deleteRowById(id) {
  fetch('http://localhost:3000/delete/' + id, { method: 'DELETE' })
    .then((response) => response.json())
    .then((data) => {
      if (data.success) {
        location.reload();
      }
    });
}


function handleEditRow(id) {
  
  const row = document.querySelector(`tr[data-id="${id}"]`);
  if (!row) return;
  const cells = row.children;
  
  const oab = cells[0].innerText;
  const cliente = cells[1].innerText;
  const status = cells[2].innerText;
  const numeroprocesso = cells[3].innerText;
  const dataabertura = cells[4].innerText;

  
  document.getElementById('update-oab-input').value = oab;
  document.getElementById('update-cliente-input').value = cliente;
  document.getElementById('update-status-input').value = status;
  document.getElementById('update-numeroprocesso-input').value = numeroprocesso;
  document.getElementById('update-dataabertura-input').value = dataabertura;

  
  document.getElementById('update-btn').dataset.id = id;

  
  document.getElementById('modal').style.display = 'block';
}


function insertRowIntoTable(data) {
  const table = document.querySelector('table tbody');
  const isTableData = table.querySelector('.no-data');

  let tableHtml = "<tr data-id='" + data.oab + "'>";
  tableHtml += `<td>${data.oab}</td>`;
  tableHtml += `<td>${data.cliente}</td>`;
  tableHtml += `<td>${data.status}</td>`;
  tableHtml += `<td>${data.numeroprocesso}</td>`;
  tableHtml += `<td>${data.dataabertura}</td>`;
  tableHtml += `<td><button class="delete-row-btn" data-id='${data.oab}'>Delete</button></td>`;
  tableHtml += `<td><button class="edit-row-btn" data-id='${data.oab}'>Edit</button></td>`;
  tableHtml += '</tr>';

  if (isTableData) {
    table.innerHTML = tableHtml;
  } else {
    const newRow = table.insertRow();
    newRow.innerHTML = tableHtml;
  }
}


function loadHTMLTable(data) {
  const table = document.querySelector('table tbody');

  if (data.length === 0) {
    table.innerHTML =
      "<tr><td class='no-data' colspan='7'>No Data</td></tr>";
    return;
  }

  let tableHtml = '';
  data.forEach(function ({ oab, cliente, status, numeroprocesso, dataabertura }) {
    tableHtml += `<tr data-id="${oab}">`;
    tableHtml += `<td>${oab}</td>`;
    tableHtml += `<td>${cliente}</td>`;
    tableHtml += `<td>${status}</td>`;
    tableHtml += `<td>${numeroprocesso}</td>`;
    tableHtml += `<td>${dataabertura}</td>`;
    tableHtml += `<td><button class="delete-row-btn" data-id="${oab}">Delete</button></td>`;
    tableHtml += `<td><button class="edit-row-btn" data-id="${oab}">Edit</button></td>`;
    tableHtml += `</tr>`;
  });

  table.innerHTML = tableHtml;
}
