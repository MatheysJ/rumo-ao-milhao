export type Question = {
  text: string;
  options: [string, string, string, string];
  /** Índice (0 a 3) da alternativa certa. */
  answer: 0 | 1 | 2 | 3;
  /** Prêmio acumulado ao acertar, em reais. */
  prize: number;
};

export const questions: Question[] = [
  { prize: 500, text: 'Quantos minutos há em uma hora e meia?', options: ['60', '75', '90', '120'], answer: 2 },
  { prize: 1000, text: 'Qual destes animais é um mamífero?', options: ['Golfinho', 'Tubarão', 'Pinguim', 'Jacaré'], answer: 0 },
  { prize: 1500, text: 'Misturando tinta azul com tinta amarela, que cor aparece?', options: ['Roxo', 'Verde', 'Laranja', 'Marrom'], answer: 1 },
  { prize: 2000, text: 'Em qual cidade fica o Palácio do Planalto?', options: ['São Paulo', 'Rio de Janeiro', 'Salvador', 'Brasília'], answer: 3 },
  { prize: 3000, text: 'Além do queijo, qual ingrediente é a base do pão de queijo?', options: ['Aveia', 'Polvilho', 'Fubá', 'Farinha de rosca'], answer: 1 },
  { prize: 4000, text: 'Quantos lados tem um hexágono?', options: ['Seis', 'Cinco', 'Sete', 'Oito'], answer: 0 },
  { prize: 5000, text: 'Qual planeta tem os anéis mais fáceis de observar?', options: ['Marte', 'Vênus', 'Mercúrio', 'Saturno'], answer: 3 },
  { prize: 6000, text: 'Em que estado fica a cidade histórica de Ouro Preto?', options: ['Goiás', 'Bahia', 'Minas Gerais', 'Espírito Santo'], answer: 2 },
  { prize: 8000, text: 'Quem escreveu o romance "Dom Casmurro"?', options: ['José de Alencar', 'Machado de Assis', 'Jorge Amado', 'Graciliano Ramos'], answer: 1 },
  { prize: 10000, text: 'Qual é o osso mais longo do corpo humano?', options: ['Úmero', 'Tíbia', 'Rádio', 'Fêmur'], answer: 3 },
  { prize: 15000, text: 'Na tabela periódica, qual é o símbolo do ouro?', options: ['Au', 'Ag', 'Or', 'Fe'], answer: 0 },
  { prize: 20000, text: 'Em que ano o Brasil sediou uma Copa do Mundo masculina pela primeira vez?', options: ['1938', '1962', '1950', '1970'], answer: 2 },
  { prize: 25000, text: 'Qual oceano banha o litoral do Chile?', options: ['Índico', 'Atlântico', 'Ártico', 'Pacífico'], answer: 3 },
  { prize: 30000, text: 'Quantas teclas tem um piano padrão?', options: ['66', '88', '92', '100'], answer: 1 },
  { prize: 40000, text: 'Qual é o menor estado brasileiro em área?', options: ['Sergipe', 'Alagoas', 'Rio de Janeiro', 'Paraíba'], answer: 0 },
  { prize: 50000, text: 'Quem pintou o quadro "Abaporu"?', options: ['Anita Malfatti', 'Di Cavalcanti', 'Tarsila do Amaral', 'Candido Portinari'], answer: 2 },
  { prize: 60000, text: 'Qual é a raiz quadrada de 196?', options: ['14', '13', '16', '18'], answer: 0 },
  { prize: 70000, text: 'Qual é a capital da Austrália?', options: ['Sydney', 'Melbourne', 'Perth', 'Camberra'], answer: 3 },
  { prize: 80000, text: 'Qual vitamina a pele produz quando exposta ao sol?', options: ['Vitamina A', 'Vitamina D', 'Vitamina C', 'Vitamina K'], answer: 1 },
  { prize: 100000, text: 'Qual lei extinguiu a escravidão no Brasil, em 1888?', options: ['Lei do Ventre Livre', 'Lei dos Sexagenários', 'Lei Áurea', 'Lei Eusébio de Queirós'], answer: 2 },
  { prize: 125000, text: 'Qual é o ponto mais alto do Brasil?', options: ['Pico da Bandeira', 'Pico da Neblina', 'Monte Roraima', 'Pico das Agulhas Negras'], answer: 1 },
  { prize: 150000, text: 'Qual órgão do corpo humano produz a insulina?', options: ['Fígado', 'Baço', 'Rim', 'Pâncreas'], answer: 3 },
  { prize: 200000, text: 'Quem compôs a ópera "O Guarani"?', options: ['Carlos Gomes', 'Villa-Lobos', 'Chiquinha Gonzaga', 'Ernesto Nazareth'], answer: 0 },
  { prize: 250000, text: 'Em qual país a moeda oficial é o forint?', options: ['Polônia', 'Romênia', 'Hungria', 'Bulgária'], answer: 2 },
  { prize: 300000, text: 'Qual elemento químico tem número atômico 26?', options: ['Cobre', 'Ferro', 'Zinco', 'Níquel'], answer: 1 },
  { prize: 400000, text: 'Qual é a capital do Cazaquistão?', options: ['Astana', 'Tashkent', 'Almaty', 'Bishkek'], answer: 0 },
  { prize: 500000, text: 'Quem foi o primeiro presidente civil do Brasil?', options: ['Campos Sales', 'Rodrigues Alves', 'Afonso Pena', 'Prudente de Morais'], answer: 3 },
  { prize: 600000, text: 'Quantos ossos tem, em geral, o esqueleto de um adulto?', options: ['186', '198', '206', '224'], answer: 2 },
  { prize: 750000, text: 'Que revolta foi liderada por africanos muçulmanos em Salvador, em 1835?', options: ['Sabinada', 'Revolta dos Malês', 'Balaiada', 'Cabanagem'], answer: 1 },
  { prize: 1000000, text: 'Qual é a maior lua do Sistema Solar?', options: ['Titã', 'Europa', 'Calisto', 'Ganimedes'], answer: 3 },
];
