function u(e,n=!0){return!n&&e===0?"—":`${new Intl.NumberFormat("fr-FR").format(Math.round(e))} FCFA`}function f(e,n={day:"2-digit",month:"2-digit",year:"numeric"}){if(!e)return"—";const o=new Date(e);return Number.isNaN(o.getTime())?e:o.toLocaleDateString("fr-FR",n)}function d(e){if(!e)return"—";const n=new Date(e);return Number.isNaN(n.getTime())?e:n.toLocaleDateString("fr-FR",{weekday:"long",day:"numeric",month:"long",year:"numeric",hour:"2-digit",minute:"2-digit"})}function g(e,n,o){const t=i=>{const c=String(i??"");return c.includes(";")||c.includes('"')||c.includes(`
`)?`"${c.replace(/"/g,'""')}"`:c},s=[n.map(t).join(";"),...o.map(i=>i.map(t).join(";"))].join(`
`),r=new Blob(["\uFEFF"+s],{type:"text/csv;charset=utf-8;"});l(r,e)}function l(e,n){const o=URL.createObjectURL(e),t=document.createElement("a");t.href=o,t.download=n,document.body.appendChild(t),t.click(),document.body.removeChild(t),URL.revokeObjectURL(o)}function p(e,n){const o=a=>a.normalize("NFD").replace(/[\u0300-\u036f]/g,"").replace(/\\/g,"\\\\").replace(/\(/g,"\\(").replace(/\)/g,"\\)"),t=["BT","/F1 16 Tf","50 780 Td",`(${o(e)}) Tj`,"/F1 11 Tf","0 -28 Td",...n.flatMap(a=>[`(${o(a)}) Tj`,"0 -18 Td"]),"ET"].join(`
`),s=[`1 0 obj
<< /Type /Catalog /Pages 2 0 R >>
endobj
`,`2 0 obj
<< /Type /Pages /Kids [3 0 R] /Count 1 >>
endobj
`,`3 0 obj
<< /Type /Page /Parent 2 0 R /MediaBox [0 0 595 842] /Contents 4 0 R /Resources << /Font << /F1 5 0 R >> >> >>
endobj
`,`4 0 obj
<< /Length ${t.length} >>
stream
${t}
endstream
endobj
`,`5 0 obj
<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica >>
endobj
`];let r=`%PDF-1.4
`;const i=[0];for(const a of s)i.push(r.length),r+=a;const c=r.length;r+=`xref
0 ${s.length+1}
0000000000 65535 f 
`;for(let a=1;a<i.length;a++)r+=`${String(i[a]).padStart(10,"0")} 00000 n 
`;return r+=`trailer
<< /Size ${s.length+1} /Root 1 0 R >>
startxref
${c}
%%EOF`,new Blob([r],{type:"application/pdf"})}export{f as a,d as b,g as e,u as f,p as g,l as t};
