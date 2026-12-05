function terbilang(angka) {
  const n = Math.floor(Math.abs(Number(angka) || 0));
  if (n === 0) return 'Nol';
  const satuan = ['', 'Satu', 'Dua', 'Tiga', 'Empat', 'Lima', 'Enam', 'Tujuh', 'Delapan', 'Sembilan', 'Sepuluh', 'Sebelas'];
  const convert = (num) => {
    if (num < 12) return satuan[num];
    if (num < 20) return `${convert(num - 10)} Belas`;
    if (num < 100) return `${convert(Math.floor(num / 10))} Puluh ${convert(num % 10)}`.trim();
    if (num < 200) return `Seratus ${convert(num - 100)}`.trim();
    if (num < 1000) return `${convert(Math.floor(num / 100))} Ratus ${convert(num % 100)}`.trim();
    if (num < 2000) return `Seribu ${convert(num - 1000)}`.trim();
    if (num < 1000000) return `${convert(Math.floor(num / 1000))} Ribu ${convert(num % 1000)}`.trim();
    if (num < 1000000000) return `${convert(Math.floor(num / 1000000))} Juta ${convert(num % 1000000)}`.trim();
    if (num < 1000000000000) return `${convert(Math.floor(num / 1000000000))} Miliar ${convert(num % 1000000000)}`.trim();
    return `${convert(Math.floor(num / 1000000000000))} Triliun ${convert(num % 1000000000000)}`.trim();
  };
  return `${convert(n)} Rupiah`;
}

function formatTanggalIndo(dateStr) {
  if (!dateStr) {
    return new Date().toLocaleDateString('id-ID', { day: '2-digit', month: 'long', year: 'numeric' });
  }
  return new Date(dateStr).toLocaleDateString('id-ID', { day: '2-digit', month: 'long', year: 'numeric' });
}

export function downloadSpbDocument(proposal, spbForm = {}) {
  const logoUrl = `${window.location.origin}/images/Logo%20Pertamina%20Patra%20Niaga%20Horizontal.png`;
  const nomorSpb =
    proposal?.transfer_order?.nomor_spb ||
    spbForm?.nomor_spb ||
    `SPB-000/000/PPNKF1500/${new Date().getFullYear()}-S9`;
  const refSurat = proposal?.approval?.nomor_surat || '-';
  const perihal = proposal?.perihal || proposal?.judul || '-';
  const namaPenerima = proposal?.nama_pengaju || '-';
  const alamat = proposal?.alamat || '-';
  const namaBank = proposal?.nama_bank || '-';
  const nomorRekening = proposal?.nomor_rekening || '-';
  const namaRekening = proposal?.nama_rekening || proposal?.nama_pengaju || '-';
  const untukPembayaran = proposal?.judul || proposal?.perihal || '-';
  const nominal = proposal?.transfer_order?.nominal || proposal?.nominal_disetujui || proposal?.nominal_usulan || 0;
  const nominalFormatted = new Intl.NumberFormat('id-ID').format(nominal);
  const nominalTerbilang = terbilang(nominal);
  const tanggalSpb = formatTanggalIndo(proposal?.transfer_order?.tanggal_spb || spbForm?.tanggal_spb);

  const html = `<!DOCTYPE html>
<html lang="id">
<head>
  <meta charset="UTF-8" />
  <title>Surat Perintah Bayar - ${nomorSpb}</title>
  <style>
    @page { size: A4; margin: 0; }
    * { box-sizing: border-box; }
    body {
      font-family: Arial, Helvetica, sans-serif;
      color: #111827;
      font-size: 11pt;
      line-height: 1.45;
      margin: 0;
      padding: 0;
      width: 210mm;
      min-height: 297mm;
      display: flex;
      flex-direction: column;
      -webkit-print-color-adjust: exact;
      print-color-adjust: exact;
    }
    .content { flex: 1; padding: 18mm 20mm 0 20mm; }
    .top-logo {
      display: flex;
      justify-content: flex-end;
      margin-bottom: 12px;
    }
    .top-logo img {
      height: 44px;
      width: auto;
      object-fit: contain;
    }
    .header { text-align: center; margin-bottom: 22px; }
    .header h1 {
      font-size: 12.5pt;
      font-weight: 700;
      text-decoration: underline;
      margin: 0 0 3px;
      letter-spacing: 0.4px;
    }
    .header p { font-size: 11pt; font-weight: 700; margin: 0; }
    .intro { margin-bottom: 14px; text-align: justify; }
    table { width: 100%; border-collapse: collapse; margin: 10px 0 16px; }
    td { padding: 5px 4px; vertical-align: top; }
    td.label { width: 165px; }
    td.sep { width: 18px; text-align: center; }
    ol.docs { margin: 0; padding-left: 18px; }
    ol.docs li { margin-bottom: 2px; }
    .closing { margin-top: 12px; text-align: justify; }
    .signature { margin-top: 26px; text-align: left; }
    .signature .space { height: 64px; }
    .signature .name { font-weight: 700; }
    .footer-wrap { margin-top: 20px; padding-bottom: 10mm; }
    .footer-info {
      display: flex;
      justify-content: flex-end;
      padding-right: 20mm;
      margin-bottom: 10px;
    }
    .footer-text {
      font-size: 9pt;
      color: #6b7280;
      line-height: 1.35;
      text-align: left;
      width: 210px;
    }
    .bottom-bar {
      height: 14px;
      width: 86%;
      background: #f9b8be;
      clip-path: polygon(0 0, 96% 0, 100% 100%, 0% 100%);
    }
  </style>
</head>
<body>
  <div class="content">
    <div class="top-logo">
      <img src="${logoUrl}" alt="Pertamina Patra Niaga" />
    </div>

    <div class="header">
      <h1>SURAT PERINTAH BAYAR</h1>
      <p>No. ${nomorSpb}</p>
    </div>

    <p class="intro">
      Ref surat nomor ${refSurat} perihal ${perihal}, memerintahkan kepada Koperasi Pekerja Putri Tujuh untuk melakukan pembayaran kepada:
    </p>

    <table>
      <tr><td class="label">Nama Penerima</td><td class="sep">:</td><td>${namaPenerima}</td></tr>
      <tr><td class="label">Alamat</td><td class="sep">:</td><td>${alamat}</td></tr>
      <tr><td class="label">Untuk Pembayaran</td><td class="sep">:</td><td>${untukPembayaran}</td></tr>
      <tr><td class="label">Sejumlah</td><td class="sep">:</td><td>Rp. ${nominalFormatted},- (${nominalTerbilang})</td></tr>
      <tr><td class="label">Bank</td><td class="sep">:</td><td>${namaBank}</td></tr>
      <tr><td class="label">Nomor Rekening</td><td class="sep">:</td><td>${nomorRekening}</td></tr>
      <tr><td class="label">Nama Rekening</td><td class="sep">:</td><td>${namaRekening}</td></tr>
      <tr>
        <td class="label">Dokumen</td>
        <td class="sep">:</td>
        <td>
          <ol class="docs">
            <li>Surat Persetujuan Permohonan Bantuan</li>
            <li>Copy Rekening</li>
            <li>KTP Rekening</li>
            <li>Kwitansi</li>
          </ol>
        </td>
      </tr>
    </table>

    <p class="closing">
      Pihak Koperasi Pekerja Putri Tujuh setelah melakukan Pembayaran untuk dapat mengirimkan Bukti Bayar kepada Comm, Rel &amp; CSR PPN RU Dumai.
    </p>
    <p class="closing">
      Demikian disampaikan, atas perhatian dan kerjasamanya diucapkan terima kasih.
    </p>

    <div class="signature">
      <div>Dumai, ${tanggalSpb}</div>
      <div>Area Manager Comm, Rel &amp; CSR RU II,</div>
      <div class="space"></div>
      <div class="name">T. Muhammad Rum</div>
    </div>
  </div>

  <div class="footer-wrap">
    <div class="footer-info">
      <div class="footer-text">
        RU II – Dumai<br />
        Jl. Raya Kilang Putri<br />
        Tujuh Dumai, Riau 28815<br />
        Telepon: (0765) 31244<br />
        Fax:<br />
        www.pertamina.com
      </div>
    </div>
    <div class="bottom-bar"></div>
  </div>

  <script>
    window.onload = function () { setTimeout(function () { window.print(); }, 300); };
  </script>
</body>
</html>`;

  const win = window.open('', '_blank', 'width=850,height=950');
  if (!win) {
    alert('Popup diblokir browser. Izinkan popup untuk mengunduh/mencetak Surat Perintah Bayar.');
    return;
  }
  win.document.open();
  win.document.write(html);
  win.document.close();
}
