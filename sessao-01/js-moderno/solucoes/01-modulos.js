// SOLUÇÃO — Exercício 01: módulos (import/export) e template literals
// VER O RESULTADO — na pasta js-moderno:
//   node solucoes/ver-01.js
//
// Em Java organizamos código em packages e usamos `import`. Em JavaScript
// cada ficheiro é um módulo: só é visível para fora o que fizermos `export`.

// 1. Exporta (named export) uma constante IVA com o valor 0.23
export const IVA = 0.23;

// 2. Exporta (named export) a função formatarPreco.
//    formatarPreco(12.5) → "12,50 €"
//    Dica: toFixed(2), replace('.', ',') e um template literal `${...}`
export function formatarPreco(valor) {
  return `${valor.toFixed(2).replace('.', ',')} €`;
}

// 3. Exporta (named export) a função descreverLivro, usando um template literal.
//    descreverLivro({ titulo: 'Clean Code', autor: { nome: 'Robert C. Martin' }, ano: 2008 })
//    → '"Clean Code" de Robert C. Martin (2008)'
export function descreverLivro(livro) {
  return `"${livro.titulo}" de ${livro.autor.nome} (${livro.ano})`;
}

// 4. Faz desta função o export DEFAULT do módulo.
//    precoComIva(10) → 12.3   (arredondado a 2 casas decimais)
//    Só pode haver um export default por ficheiro, e importa-se sem chavetas:
//    import precoComIva, { IVA } from './01-modulos.js';
export default function precoComIva(valor) {
  return Math.round(valor * (1 + IVA) * 100) / 100;
}

// 5. EXTRA: re-exporta `livros` a partir de '../dados/livros.js'
//    (numa só linha, sem o importar primeiro)
export { livros } from '../dados/livros.js';
