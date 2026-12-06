export function somenteNumeros(texto: string): string {
  return texto.replace(/\D/g, '');
}

export function formatarCnpj(cnpj: string): string {
  if (cnpj.length !== 14) {
    return cnpj;
  }
  return (
    cnpj.slice(0, 2) + '.' + cnpj.slice(2, 5) + '.' + cnpj.slice(5, 8) + '/' + cnpj.slice(8, 12) + '-' + cnpj.slice(12)
  );
}

export function mascararData(texto: string): string {
  const d = somenteNumeros(texto).slice(0, 8);
  let r = d.slice(0, 2);
  if (d.length > 2) r += '/' + d.slice(2, 4);
  if (d.length > 4) r += '/' + d.slice(4, 8);
  return r;
}

export function isoParaBr(iso: string): string {
  const [ano, mes, dia] = iso.split('-');
  if (!ano || !mes || !dia) {
    return '';
  }
  return `${dia}/${mes}/${ano}`;
}

export function brParaIso(br: string): string | null {
  const m = /^(\d{2})\/(\d{2})\/(\d{4})$/.exec(br);
  if (!m) {
    return null;
  }
  const dia = Number(m[1]);
  const mes = Number(m[2]);
  const ano = Number(m[3]);
  const data = new Date(ano, mes - 1, dia);
  if (data.getFullYear() !== ano || data.getMonth() !== mes - 1 || data.getDate() !== dia) {
    return null;
  }
  return `${m[3]}-${m[2]}-${m[1]}`;
}

export function formatarValor(valor: number): string {
  return valor.toFixed(2).replace('.', ',');
}
