const apiBase = '/api';

async function fetchPatients(){
  const res = await fetch(apiBase + '/patients');
  const data = await res.json();
  return data;
}

function formatDate(dtStr){
  try {
    const d = new Date(dtStr);
    return d.toLocaleString();
  } catch { return dtStr }
}

function makeRow(p){
  const tr = document.createElement('tr');
  tr.innerHTML = `
    <td>${escapeHtml(p.name)}</td>
    <td>${p.age ?? ''}</td>
    <td>${p.gender ?? ''}</td>
    <td>${escapeHtml(p.phone ?? '')}</td>
    <td>${escapeHtml(p.ailment ?? '')}</td>
    <td>${formatDate(p.created_at)}</td>
    <td class="actions">
      <button class="del" data-id="${p.id}">Delete</button>
    </td>
  `;
  return tr;
}

function escapeHtml(s){
  if (!s) return '';
  return s.replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;');
}

async function renderPatients(){
  const body = document.getElementById('patientsBody');
  body.innerHTML = '<tr><td colspan="7">Loading…</td></tr>';
  try {
    const patients = await fetchPatients();
    if (!patients.length){
      body.innerHTML = '<tr><td colspan="7" style="text-align:center;color:#6b7280">No patients yet</td></tr>';
    } else {
      body.innerHTML = '';
      patients.forEach(p => body.appendChild(makeRow(p)));
    }
    document.getElementById('countText').textContent = patients.length + ' patient(s)';
  } catch (err){
    body.innerHTML = '<tr><td colspan="7" style="color:red">Failed to load</td></tr>';
    console.error(err);
  }
}

async function addPatient(ev){
  ev.preventDefault();
  const form = ev.target;
  const fd = new FormData(form);
  const payload = {
    name: fd.get('name'),
    age: fd.get('age') ? Number(fd.get('age')) : null,
    gender: fd.get('gender'),
    phone: fd.get('phone'),
    ailment: fd.get('ailment')
  };
  try {
    const res = await fetch(apiBase + '/patients', {
      method:'POST',
      headers: {'Content-Type':'application/json'},
      body: JSON.stringify(payload)
    });
    if (!res.ok) {
      const err = await res.json();
      alert('Error: ' + (err.error || res.statusText));
      return;
    }
    const newRec = await res.json();
    // prepend new row
    const body = document.getElementById('patientsBody');
    const row = makeRow(newRec);
    body.insertBefore(row, body.firstChild);
    document.getElementById('countText').textContent = 
      (Number(document.getElementById('countText').textContent.split(' ')[0] || 0) + 1) + ' patient(s)';
    form.reset();
  } catch (err){
    console.error(err);
    alert('Failed to add patient');
  }
}

async function deletePatient(id, btn){
  if (!confirm('Delete patient? This cannot be undone.')) return;
  try {
    const res = await fetch(apiBase + '/patients/' + id, { method: 'DELETE' });
    if (!res.ok) {
      alert('Delete failed');
      return;
    }
    // remove row
    const row = btn.closest('tr');
    row.remove();
    // update count
    const countText = document.getElementById('countText');
    const current = Number(countText.textContent.split(' ')[0] || 0);
    countText.textContent = (Math.max(0, current - 1)) + ' patient(s)';
  } catch (err){
    console.error(err);
    alert('Delete failed');
  }
}

document.addEventListener('click', (e) => {
  if (e.target.matches('.del')){
    const id = e.target.getAttribute('data-id');
    deletePatient(id, e.target);
  }
});

document.getElementById('addForm').addEventListener('submit', addPatient);
document.getElementById('clearBtn').addEventListener('click', () => document.getElementById('addForm').reset());
document.getElementById('refreshBtn').addEventListener('click', renderPatients);

renderPatients();
