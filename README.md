# Catálogo Interativo Mobile

Aplicativo desenvolvido em React Native com Expo para o projeto acadêmico **Catálogo Interativo Mobile com Listagem de Produtos por Categoria**.

## Funcionalidades

- Login simulado com validação de e-mail e senha.
- Armazenamento temporário do usuário com Redux Toolkit.
- Catálogo separado nas abas Masculino e Feminino.
- Filtro por subcategoria.
- Consumo da API REST DummyJSON usando Axios.
- Loading durante as requisições.
- Tratamento de erros e botão para tentar novamente.
- Tela de detalhes com ID do produto.
- Exibição de imagem, nome, descrição, preço e desconto.
- Logout com limpeza do estado Redux.
- Layout responsivo para dispositivos móveis.

## Tecnologias

- React Native
- Expo SDK 54
- Axios
- Redux Toolkit
- React Redux
- React Navigation

## Requisitos

- Node.js 20.19.x ou superior compatível com Expo SDK 54.
- npm.
- Expo Go no celular ou emulador Android/iOS.

## Como executar

### 1. Criar/abrir o projeto

Se você recebeu este projeto em ZIP, extraia a pasta e abra no VS Code.

### 2. Instalar dependências

```bash
npm install
```

Caso o Expo indique incompatibilidade de versões, execute:

```bash
npx expo install --fix
```

### 3. Iniciar

```bash
npx expo start
```

Depois:

- pressione `a` para Android Emulator;
- pressione `i` para iOS Simulator no macOS;
- ou leia o QR Code com o Expo Go.

## Login

O login é simulado.

Use, por exemplo:

E-mail:
```text
aluno@email.com
```

Senha:
```text
123456
```

Não existe autenticação real neste projeto. O objetivo acadêmico é demonstrar validação de campos e armazenamento temporário do usuário.

## API

Base:
`https://dummyjson.com`

Categorias masculinas:

- mens-shirts
- mens-shoes
- mens-watches

Categorias femininas:

- womens-bags
- womens-dresses
- womens-jewellery
- womens-shoes
- womens-watches

Detalhes:
`https://dummyjson.com/products/{id}`

## Estrutura

```text
src/
├── components/
│   ├── ErrorMessage.js
│   ├── Loading.js
│   └── ProductCard.js
├── navigation/
│   └── AppNavigator.js
├── screens/
│   ├── LoginScreen.js
│   ├── ProductDetailsScreen.js
│   └── ProductsScreen.js
├── services/
│   └── api.js
├── store/
│   ├── store.js
│   └── userSlice.js
└── styles/
    └── globalStyles.js
```

## Fluxo

```text
Login
  ↓
Catálogo
  ├── Masculino
  │    ├── Camisas
  │    ├── Calçados
  │    └── Relógios
  │
  └── Feminino
       ├── Bolsas
       ├── Vestidos
       ├── Joias
       ├── Calçados
       └── Relógios

Produto → Detalhes → Voltar
                    ↓
                  Logout
                    ↓
                  Login
```

## Boas práticas aplicadas

- Separação de telas, componentes, serviços e estado global.
- Axios centralizado em `services/api.js`.
- Redux Toolkit para estado de autenticação simulada.
- Componentização de cards, loading e mensagens de erro.
- Uso de `async/await`.
- Tratamento de erros de requisição.
- Estados de carregamento e atualização.
- Navegação por parâmetro de ID.
- `FlatList` para renderização eficiente da lista.

## Reflexão contextual para o PDF

Os aplicativos móveis são importantes para o e-commerce porque facilitam o acesso do consumidor aos produtos em qualquer lugar, oferecendo uma experiência rápida e adaptada a dispositivos móveis. Neste projeto, o catálogo apresenta produtos organizados por categorias, tornando a navegação mais intuitiva. Um dos principais desafios foi consumir uma API REST externa e transformar os dados recebidos em componentes visuais. Também foi necessário tratar estados de carregamento e possíveis erros de conexão para evitar uma experiência ruim para o usuário. A navegação entre login, catálogo e detalhes foi organizada com React Navigation. O Redux Toolkit foi utilizado para manter os dados temporários do usuário e controlar o logout. Axios foi utilizado para centralizar as requisições HTTP. A separação entre telas, componentes, serviços e estado demonstra uma estrutura mais organizada e próxima de um projeto real. Dessa forma, o aplicativo reúne conceitos de React Native, APIs REST, navegação, gerenciamento de estado e boas práticas de desenvolvimento mobile.

## Roteiro do vídeo Pitch

**0:00–0:30 — Apresentação**
- Nome do projeto.
- Objetivo do aplicativo.

**0:30–1:00 — Login**
- Mostrar validação.
- Fazer login com e-mail e senha válidos.

**1:00–2:00 — Catálogo**
- Mostrar aba Masculino.
- Mostrar categorias.
- Mostrar aba Feminino.
- Explicar que os produtos vêm da API DummyJSON.

**2:00–3:00 — Detalhes**
- Abrir um produto.
- Mostrar imagem, nome, descrição, preço e desconto.
- Voltar para o catálogo.

**3:00–3:30 — Logout**
- Clicar em Sair.
- Mostrar retorno ao login.

**3:30–4:00 — Desafios e conclusão**
- API externa.
- Loading e erros.
- Navegação.
- Redux Toolkit.
- Separação da estrutura do projeto.

## Entrega no GitHub

Recomenda-se publicar:

- Código-fonte.
- README.md.
- Prints das telas.
- PDF de até 2 páginas com as telas e explicações.

Não publique `node_modules`.

## Fontes

- DummyJSON: https://dummyjson.com/docs
- Axios: https://axios-http.com/
- Redux Toolkit: https://redux-toolkit.js.org/
- React Navigation: https://reactnavigation.org/
- Expo: https://docs.expo.dev/
