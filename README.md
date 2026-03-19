# 🎯 OVI-LÁ JOVEM - Site Profissional de Pedidos Online

## 📋 Descrição

Site profissional, moderno e responsivo para a marca **OVI-LÁ JOVEM**, uma plataforma de vendas online de vestuário para a comunidade de Maputo, Moçambique.

**Slogan:** "Veste Quem Tem Atitude"

---

## 📦 Arquivos Inclusos

```
├── index.html              # Página inicial com hero section e destaques
├── camisetas.html          # Categoria: 20 camisetas com preços e tamanhos
├── cropped.html            # Categoria: 20 cropped com preços e tamanhos
├── camisolas.html          # Categoria: 20 camisolas com preços e tamanhos
├── conjuntos.html          # Categoria: 20 conjuntos com preços e tamanhos
├── bones.html              # Categoria: 20 bonés com preços
├── sobre.html              # Página sobre a marca, missão e visão
├── style.css               # Folha de estilos completa (responsiva)
├── script.js               # Funcionalidades interativas e integração WhatsApp
└── README.md               # Este arquivo
```

---

## 🎨 Design & Características

### Estética
- **Cores:** Preto e branco (seguindo o logo) com acentos dourados
- **Tipografia:** Moderna e profissional
- **Responsivo:** Desktop, tablet e mobile totalmente otimizados

### Funcionalidades
✅ Menu fixo com navegação suave  
✅ Hero section com texto animado automático  
✅ Seção de destaques na homepage  
✅ Galeria responsiva em grid  
✅ Lightbox com navegação (anterior/próximo)  
✅ Seleção de tamanhos para produtos  
✅ Preços visíveis em Meticais (MZN)  
✅ Botão flutuante WhatsApp  
✅ Integração automática com WhatsApp  
✅ Menu hambúrguer para mobile  
✅ Animações suaves e modernas  
✅ SEO básico configurado  

---

## 🚀 Como Usar

### 1. Instalação Local
- Extraia todos os arquivos para uma pasta
- Abra `index.html` no seu navegador

### 2. Upload para Servidor Web
- Envie todos os arquivos para seu servidor web
- Certifique-se que os arquivos `.html`, `.css` e `.js` estão no mesmo diretório
- Acesse o domínio do seu site

### 3. Integração WhatsApp (IMPORTANTE)
No arquivo `script.js`, procure pela linha:
```javascript
const WHATSAPP_NUMBER = '258847500000'; // Substitua pelo número real
```

**Substitua `258847500000` pelo seu número de WhatsApp real em formato internacional** (ex: 258847123456)

---

## 📝 Estrutura de Preços

Todos os produtos incluem preços em **Meticais (MZN)**:

- **Camisetas:** 750 - 1000 MZN
- **Cropped:** 800 - 1050 MZN
- **Camisolas:** 850 - 1100 MZN
- **Conjuntos:** 1200 - 1420 MZN
- **Bonés:** 420 - 550 MZN

---

## 🔧 Personalização

### Adicionar Novos Produtos
1. Copie uma seção `<div class="galeria-item">` existente
2. Altere:
   - `<img src="">` - URL da imagem
   - `<h3>` - Nome do produto
   - `<p>` - Descrição
   - `.produto-preco` - Preço em MZN
   - `.tamanho-btn` - Tamanhos (se aplicável)

### Mudar Cores
No arquivo `style.css`, edite as variáveis CSS:
```css
:root {
  --primary: #000000;      /* Preto */
  --secondary: #ffffff;    /* Branco */
  --accent: #FFD700;       /* Dourado */
}
```

### Adicionar Novas Categorias
1. Crie um novo arquivo HTML (ex: `camisetas_infantis.html`)
2. Copie a estrutura de `camisetas.html`
3. Atualize a navegação em `header` para incluir o novo link

---

## 📱 Responsividade

O site é totalmente responsivo e funciona perfeitamente em:
- ✅ Desktop (1920px+)
- ✅ Tablet (768px - 1024px)
- ✅ Mobile (320px - 767px)

Menu hambúrguer automático aparece em telas < 768px

---

## 🔒 Segurança & SEO

- Meta tags configuradas para SEO básico
- Descrições em todas as páginas
- Links internos otimizados
- Open Graph tags (pronto para redes sociais)
- Sem dados sensíveis armazenados localmente

---

## 🛠️ Tecnologias Utilizadas

- **HTML5** - Estrutura semântica
- **CSS3** - Animações e responsividade
- **JavaScript Vanilla** - Funcionalidades interativas
- **WhatsApp API** - Integração de pedidos

---

## 📞 Suporte WhatsApp

O site redireciona automaticamente para WhatsApp com mensagens pré-formatadas:

**Exemplo de Mensagem:**
```
Olá, quero comprar o produto:

*Camiseta Clássica Preta*
Categoria: Camisetas
Preço: 750 MZN
Tamanho: M

Por favor, confirme a disponibilidade e os detalhes de entrega.
```

---

## 📊 Analytics (Opcional)

Para adicionar Google Analytics:
1. Crie uma conta no Google Analytics
2. Adicione este código antes de `</body>` em todas as páginas:
```html
<!-- Google Analytics -->
<script async src="https://www.googletagmanager.com/gtag/js?id=GA_ID"></script>
<script>
  window.dataLayer = window.dataLayer || [];
  function gtag(){dataLayer.push(arguments);}
  gtag('js', new Date());
  gtag('config', 'GA_ID');
</script>
```

---

## 🎯 Próximos Passos Recomendados

1. **Domínio & Hospedagem**
   - Registre um domínio (ex: ovilajovem.co.mz)
   - Contrate hospedagem web confiável

2. **Email Corporativo**
   - Configure email profissional (@ovilajovem.co.mz)

3. **SSL/HTTPS**
   - Ative certificado SSL (geralmente gratuito)

4. **Fotos Reais**
   - Substitua as imagens de placeholder pelas suas fotos reais
   - Mantenha dimensões (300x300px mínimo)

5. **Redes Sociais**
   - Adicione links para Instagram, Facebook, TikTok
   - Integre feed do Instagram (opcional)

6. **Pagamentos Online**
   - Considere adicionar pagamento online via e-Mola ou similares

---

## 📋 Checklist de Lançamento

- [ ] Número WhatsApp atualizado
- [ ] Fotos reais adicionadas
- [ ] Preços verificados
- [ ] Links internos testados
- [ ] Mobile testado em múltiplos dispositivos
- [ ] Navegação suave verificada
- [ ] Lightbox funcionando
- [ ] Botão WhatsApp flutuante ativo
- [ ] Meta tags atualizadas
- [ ] Domínio apontando para servidor
- [ ] Email corporativo funcionando
- [ ] SSL/HTTPS ativado

---

## 📧 Suporte

Para dúvidas ou melhorias:
- Contacte via WhatsApp
- Teste todas as funcionalidades antes do lançamento
- Verifique a compatibilidade em diferentes navegadores

---

## 📄 Licença & Direitos

© 2024 OVI-LÁ JOVEM. Todos os direitos reservados.

Site desenvolvido com padrões internacionais de qualidade e profissionalismo.

---

## ✨ Destaques Técnicos

✅ **Performance**
- Código otimizado e minificado
- Carregamento rápido de imagens
- Lazy loading pronto

✅ **Acessibilidade**
- Navegação por teclado
- Contraste adequado de cores
- HTML semântico

✅ **Manutenção**
- Código bem organizado e comentado
- Fácil de atualizar e expandir
- Sem dependências externas desnecessárias

---

**Desenvolvido com paixão para a comunidade de Maputo! 🎯**

OVI-LÁ JOVEM - Veste Quem Tem Atitude
