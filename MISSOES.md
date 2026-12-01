# Checa Aí — Missões (v1: 9 missões: 3 fáceis, 3 médias, 3 difíceis)

> Conteúdo das missões, para o grupo revisar e para o Claude Code converter em `js/missions-data.js`.
> Base: Cartilha de Segurança para Internet do CERT.br — fascículo **Boatos** (jul/2024) e fascículo **Redes Sociais**. Os PDFs ficam em `cartilhas/`.
> Tudo é **fictício e marcado como "Simulação"**: a cidade (Nova Aurora), as escolas, os órgãos, os perfis e os sites são inventados.
> Tema da estação: **origem, data e contexto**. Sem golpes/phishing (Estação 1) e sem IA/deepfake (Grupo 5 da outra turma).

## Como a partida funciona
- 9 missões: 3 fáceis, 3 médias, 3 difíceis.
- Cada partida sorteia **1 fácil + 1 média + 1 difícil**, nessa ordem. Assim, cada visitante pega uma combinação diferente.
- Para crescer depois: 12 missões (4 de cada nível). O sorteio continua igual.
- Vereditos possíveis em todas as missões: **Verdadeira · Falsa · Enganosa / fora de contexto · Sem provas suficientes**.
- As missões usam os 4 vereditos, para o visitante não achar que "tudo é mentira".

| # | Nível | Missão | Veredito |
|---|---|---|---|
| F1 | Fácil | Aulas suspensas na semana que vem | Sem provas suficientes |
| F2 | Fácil | A corrente do aplicativo pago | Falsa |
| F3 | Fácil | A mostra cancelada | Falsa |
| M1 | Médio | A enchente de hoje (que não era de hoje) | Enganosa / fora de contexto |
| M2 | Médio | A pesquisa do celular na sala | Enganosa / fora de contexto |
| M3 | Médio | A multa do lixo | Verdadeira |
| D1 | Difícil | O comunicado oficial que não existia | Falsa |
| D2 | Difícil | A ponte interditada | Verdadeira |
| D3 | Difícil | A escola que vai fechar | Sem provas suficientes |

### Balanceamento dos vereditos
| | Fácil | Médio | Difícil | Total |
|---|---|---|---|---|
| Verdadeira | — | M3 | D2 | 2 |
| Falsa | F2, F3 | — | D1 | 3 |
| Enganosa | — | M1, M2 | — | 2 |
| Sem provas | F1 | — | D3 | 2 |

Regra: ao chegar a 12, manter a proporção de ~20% verdadeiras, ~35% falsas, ~20% enganosas, ~20% sem provas.

Formato de cada missão: **publicação** (o que o visitante vê) → **ferramentas** (cada uma revela uma pista ao tocar) → **"O que é suspeito aqui?"** (sinais; ✅ = sinal verdadeiro, ❌ = isca) → **veredito** → **gabarito comentado** → **Como se proteger** → **referência da cartilha**.

---

## F1 · Fácil — Aulas suspensas na semana que vem
**Formato:** mensagem em grupo de aplicativo ("Turma 1º Ano 🏫"), marcada como *Encaminhada com frequência*.

**Publicação:**
> URGENTE!!! A Escola Estadual Monte Verde vai SUSPENDER as aulas a semana que vem inteira. Avisa todo mundo, compartilha antes que apaguem!!!

**Ferramentas:**
- **Ver o histórico da mensagem** → A mensagem está marcada como "Encaminhada com frequência". O histórico mostra só quem a enviou ao grupo; o autor original não aparece.
- **Site oficial da escola** → A lista de avisos termina num comunicado de 15 dias atrás, sobre a feira de ciências.
- **Ver a data da mensagem** → O texto diz "a semana que vem". A mensagem não mostra o dia em que foi escrita.

**O que é suspeito aqui?**
- ❌ Foi enviada no grupo da turma
- ✅ Pede para compartilhar antes que "apaguem"
- ❌ Tem várias palavras em letras maiúsculas
- ✅ Não mostra quem fez o anúncio
- ❌ Cita o nome de uma escola
- ✅ Fala em "semana que vem" sem dizer a data

**Veredito:** Sem provas suficientes

**Gabarito comentado:** Ninguém confirmou nem desmentiu o anúncio. Não dá para dizer que é falso, mas também não há prova de que seja verdade. Letras maiúsculas ou vir de um grupo conhecido não provam nada. Sem fonte e sem data, o certo é não repassar e esperar o canal oficial.

**Como se proteger:** Na dúvida, não compartilhe. Procure o site ou o perfil oficial da escola, ou pergunte direto à secretaria.

**Cartilha:** Boatos — "Tem cara de boato?", "Vá direto à fonte da notícia", "Ajude a combater os boatos".

---

## F2 · Fácil — A corrente do aplicativo pago
**Formato:** mensagem encaminhada em conversa particular.

**Publicação:**
> ⚠️ ATENÇÃO: a partir de segunda-feira o app de mensagens vai cobrar R$ 0,37 por mensagem enviada! Para continuar GRÁTIS, repasse este aviso para 10 contatos. Quem não repassar terá a conta apagada. Informação confirmada pelo dono do aplicativo!

**Ferramentas:**
- **Site oficial do aplicativo** → A página de novidades não cita cobrança por mensagem. A página de ajuda diz: "O aplicativo é gratuito."
- **Agência de checagem** → "Checagem: não é verdade. Essa corrente circula desde 2015, com pequenas mudanças no valor."
- **Reler a mensagem** → A mensagem diz: "Informação confirmada pelo dono do aplicativo!". É a única menção a quem confirmou.

**O que é suspeito aqui?**
- ✅ Exige repassar para 10 contatos
- ❌ Cita um valor em reais
- ✅ Ameaça apagar a conta de quem não repassar
- ✅ Diz que o dono confirmou, sem mostrar onde
- ❌ Começa com um emoji de alerta
- ✅ O site oficial do aplicativo não fala em cobrança

**Veredito:** Falsa

**Gabarito comentado:** É uma corrente antiga. O site oficial não anuncia cobrança, e agências de checagem já classificaram a mensagem como falsa. Repasse obrigatório com ameaça é padrão de corrente; valor em reais e emoji de alerta não provam nada.

**Como se proteger:** Não repasse correntes. Confira no canal oficial do serviço e em uma agência de checagem antes de acreditar.

**Cartilha:** Boatos — "O que são boatos?" (correntes), "Consulte agências de checagem".

---

## F3 · Fácil — A mostra cancelada
**Formato:** documento (imagem de um comunicado) circulando no grupo de alunos ("Turma 1º Ano"), marcado como *Encaminhada*. Cabeçalho com o logo do IFNMG Campus Arinos (assets/images/marcas/ifnmg-arinos.png).

**Publicação (texto do documento):**
> Instituto Federal do Norte de Minas Gerais — Campus Arinos · Coordenação de Ensino
> COMUNICADO Nº 058/2026 — Informamos que a Mostra de Cibersegurança CiberMissões 2026 está CANCELADA por motivo de manutenção na rede do campus. As atividades serão remarcadas em data a definir.
> Arinos, 27 de novembro de 2026. Marta Regina Fontoura — Coordenadora de Ensino

**Ferramentas:**
- **Site oficial do campus** → Notícia publicada ontem: "CiberMissões 2026 acontece nesta quinta". A lista de comunicados vai até o nº 057.
- **Ver onde você está** → Você está na mostra agora: as estações estão abertas e recebendo visitantes.
- **Analisar a imagem** → O logo é igual ao do site do campus. O nome de quem assina não consta no quadro de servidores do campus.

**O que é suspeito aqui?**
- ❌ Tem o logo do campus
- ✅ O comunicado nº 058 não está na lista do site do campus
- ❌ Tem número de comunicado
- ✅ Quem assina não consta no quadro de servidores
- ❌ Escreve "CANCELADA" em letras maiúsculas
- ✅ Diz que a mostra foi cancelada, e ela está acontecendo agora
- ❌ Dá como motivo a manutenção na rede do campus

**Veredito:** Falsa

**Gabarito comentado:** Logo e número de comunicado parecem oficiais, mas não provam nada: qualquer um copia um logotipo. O comunicado não está na lista do site, quem assina não consta entre os servidores e a mostra está acontecendo. É um comunicado falso.

**Como se proteger:** Comunicado da escola se confere no site e nos canais oficiais do campus. Logotipo não é prova.

**Cartilha:** Boatos — "Vá direto à fonte da notícia", "Observe os detalhes de imagens e vídeos".

---

## M1 · Médio — A enchente de hoje (que não era de hoje)
**Formato:** post de rede social de um perfil comum (@noticias.da.aurora.ja), com foto de rua alagada, carros com água até a porta.

**Publicação:**
> AGORA! Centro de Nova Aurora debaixo d'água 😱 Evitem a Avenida Central! Compartilhem pra todo mundo saber!

**Ferramentas:**
- **Buscar a imagem** → A mesma foto aparece em reportagens de 2008 sobre uma enchente em Cedar Rapids, nos Estados Unidos.
- **Conferir a data** → O post foi publicado hoje, às 10h12. As reportagens com a mesma foto são de 2008.
- **Defesa Civil de Nova Aurora (perfil oficial)** → "Sem chuva forte nas últimas 24 horas. Nenhum ponto de alagamento registrado."

**O que é suspeito aqui?**
- ✅ A foto aparece em reportagens de 2008, de outro país
- ❌ Mostra uma rua alagada com carros
- ❌ Usa um emoji de susto
- ✅ A Defesa Civil local não registra alagamento hoje
- ❌ Cita a Avenida Central pelo nome

**Veredito:** Enganosa / fora de contexto

**Gabarito comentado:** A foto é verdadeira, a enchente aconteceu, mas em 2008 e nos Estados Unidos. Usar um conteúdo real com data ou local trocados também engana. Por isso não é "montagem": a imagem não foi editada, só tirada do contexto.

**Como se proteger:** Busque a imagem para achar a primeira publicação. Confira a data do fato e se o local bate. Para emergências, siga a Defesa Civil.

**Cartilha:** Boatos — "Confira a data da notícia e dos fatos", "Observe os detalhes de imagens e vídeos" (busque a versão original).

---

## M2 · Médio — A pesquisa do celular na sala
**Formato:** post com manchete e link, publicado pelo site "Saber Já!".

**Publicação:**
> CIÊNCIA COMPROVA: celular na sala de aula derruba as notas dos alunos pela METADE! 📉 Leia a pesquisa completa →

**Ferramentas:**
- **Ler o original** → A pesquisa foi feita por uma universidade, com 120 alunos. Resultado: quem usava o celular para assuntos fora da aula tirou, em média, 6% menos nas provas.
- **Conferir a data** → A pesquisa é de 2016. O post foi publicado esta semana.
- **Comparar com outras fontes** → Dois jornais conhecidos noticiaram a mesma pesquisa: "Uso do celular fora da aula tem relação com notas um pouco menores".

**O que é suspeito aqui?**
- ❌ Tem um link para a pesquisa completa
- ✅ Diz "pela METADE", e a pesquisa mediu 6% a menos
- ❌ Começa com palavras em letras maiúsculas
- ✅ Publica esta semana uma pesquisa de 2016
- ❌ Usa um emoji de gráfico
- ✅ Fala em "celular na sala", e a pesquisa trata de uso fora da aula

**Veredito:** Enganosa / fora de contexto

**Gabarito comentado:** A pesquisa é real, mas a manchete distorce o resultado: a diferença foi de 6%, não de 50%, o estudo é de 2016 e trata de uso fora da aula. Link, maiúsculas e emoji não provam nada: o que vale é comparar com o original.

**Como se proteger:** Não se guie só pelo título. Abra a fonte original, compare números e datas e veja como veículos confiáveis noticiaram o assunto.

**Cartilha:** Boatos — "Não se deixe levar pelo título da notícia", "Cheque os fatos em mais de uma fonte".

---

## M3 · Médio — A multa do lixo
**Formato:** mensagem encaminhada no grupo "Vizinhos da Rua das Flores" (badge *Encaminhada*), sem imagem.

**Publicação:**
> A partir de 1º de dezembro, quem colocar lixo na calçada fora do horário da coleta vai levar multa de R$ 150 em Nova Aurora. Saiu a lei! Avisem os vizinhos.

**Ferramentas:**
- **Procurar a lei** → No site da Câmara Municipal de Nova Aurora está a Lei nº 2.341/2026, publicada em 3 de novembro.
- **Conferir a data** → A Lei nº 2.341/2026 vale a partir de 1º de dezembro de 2026, a mesma data citada na mensagem.
- **Comparar com outras fontes** → O jornal Diário da Aurora e o perfil oficial da Prefeitura explicam a mesma regra e o mesmo valor: R$ 150.

**O que é suspeito aqui?**
- ❌ Cita uma multa de R$ 150
- ✅ Foi enviada sem o link da lei
- ❌ Diz que "saiu a lei"
- ✅ Não mostra quem escreveu a mensagem

**Veredito:** Verdadeira

**Gabarito comentado:** A mensagem veio sem link e sem autor, mas a lei existe: está no site da Câmara, foi publicada em 3 de novembro, e o jornal e a Prefeitura confirmam a regra e o valor. Multa e valor na mensagem não provam nada: o que valeu foi a checagem.

**Como se proteger:** Quando for repassar algo verdadeiro, mande junto o link da fonte oficial.

**Cartilha:** Boatos — "Vá direto à fonte da notícia", "Cheque os fatos em mais de uma fonte".

---

## D1 · Difícil — O comunicado oficial que não existia
**Formato:** imagem de um documento com brasão, cabeçalho "Prefeitura Municipal de Nova Aurora — Secretaria de Educação", número de ofício e assinatura. Circulando no grupo de pais.

**Publicação (texto do documento):**
> OFÍCIO Nº 487/2026 — Comunicamos que, devido à reforma das escolas municipais, as provas finais estão ADIADAS para fevereiro de 2027. Nova Aurora, 31 de novembro de 2026. Secretária Municipal de Educação.

**Ferramentas:**
- **Site oficial da Prefeitura** → A lista de ofícios de 2026 vai até o nº 312. Não há ofício nº 487.
- **Perfil oficial da Secretaria de Educação** → Post de ontem: "ATENÇÃO: circula um comunicado que não foi emitido pela Secretaria sobre adiamento das provas. O calendário está mantido."
- **Analisar a imagem** → O brasão tem cores diferentes das do brasão do site oficial. A data escrita é 31 de novembro. Na assinatura, aparece o cargo, sem o nome.

**O que é suspeito aqui?**
- ✅ Traz a data 31 de novembro, e novembro tem 30 dias
- ❌ Cita a reforma das escolas municipais
- ✅ O ofício nº 487 não está na lista do site da Prefeitura
- ✅ O brasão tem cores diferentes do brasão oficial
- ❌ Escreve "ADIADAS" em letras maiúsculas
- ✅ A assinatura traz o cargo, sem o nome
- ❌ Traz o nome da Secretaria de Educação no topo

**Veredito:** Falsa

**Gabarito comentado:** A aparência oficial sozinha não prova nada. Aqui o documento traz data que não existe, número fora da lista do site e brasão diferente, e a própria Secretaria avisou que não o emitiu. É uma falsificação.

**Como se proteger:** Documento "oficial" se confere no canal oficial: site e perfis verificados da instituição. Se ela desmentiu, ajude a avisar quem compartilhou.

**Cartilha:** Boatos — "Vá direto à fonte da notícia", "Observe os detalhes de imagens e vídeos", "Oriente outras pessoas a não compartilharem boatos".

---

## D2 · Difícil — A ponte interditada
**Formato:** mensagem encaminhada no grupo da família, sem imagem.

**Publicação:**
> Gente, a ponte do Rio Aurora na estrada pra Vila Serena tá INTERDITADA até sexta! Rachou a pilastra. Quem for viajar vai ter que dar a volta por Santa Luz. Passem pra frente!

**Ferramentas:**
- **Reler a mensagem** → A mensagem cita a ponte do Rio Aurora, a estrada para a Vila Serena, o prazo "até sexta" e o desvio por Santa Luz.
- **Órgão oficial de estradas (site do DER Estadual, fictício)** → Aviso publicado ontem: "Ponte sobre o Rio Aurora (km 42) interditada para vistoria estrutural até sexta-feira. Desvio por Santa Luz."
- **Comparar com outras fontes** → A rádio local e o perfil oficial da Prefeitura repetem a informação, com a mesma data.

**O que é suspeito aqui?**
- ❌ Fala de uma pilastra rachada
- ✅ Foi encaminhada, sem link para a fonte
- ❌ Cita um prazo ("até sexta")
- ❌ Indica um desvio por Santa Luz
- ✅ Pede para "passar pra frente"
- ❌ Chegou num grupo de família

**Veredito:** Verdadeira

**Gabarito comentado:** A mensagem tinha pontos de atenção (encaminhada, sem link, pedindo repasse), mas a checagem confirmou: o órgão oficial de estradas, a Prefeitura e a rádio publicaram a mesma informação. Desconfiar é o primeiro passo; o veredito vem depois de checar.

**Como se proteger:** Se for repassar algo verdadeiro, mande junto o link da fonte oficial. Assim quem recebe também consegue checar.

**Cartilha:** Boatos — "Cheque os fatos em mais de uma fonte", "Informe-se com outras pessoas e meios de comunicação".

---

## D3 · Difícil — A escola que vai fechar
**Formato:** conversa particular, sem badge, sem imagem.

**Publicação:**
> Menina, minha prima que trabalha na prefeitura disse que a Escola Municipal Vale do Sol vai FECHAR no ano que vem! Os alunos vão ser mandados pra outras escolas. Já tá decidido!!

**Ferramentas:**
- **Ver de onde veio** → A mensagem atribui a informação a "minha prima que trabalha na prefeitura".
- **Site oficial da Prefeitura** → Há um "Estudo de reorganização da rede municipal de ensino" em andamento. O texto do estudo não cita escolas pelo nome e não traz decisões.
- **Comparar com outras fontes** → O Diário da Aurora noticiou: "Prefeitura estuda mudanças na rede escolar; nada foi decidido. Audiência pública em março."

**O que é suspeito aqui?**
- ✅ A informação vem de uma pessoa sem nome ("minha prima")
- ❌ Cita o nome de uma escola
- ✅ Diz "já tá decidido", e o estudo não traz decisão
- ❌ Chegou numa conversa particular
- ✅ O estudo da Prefeitura não cita a escola

**Veredito:** Sem provas suficientes

**Gabarito comentado:** Existe um estudo, mas ele não cita a escola nem decidiu nada, e a audiência só acontece em março. Não dá para dizer que é verdade nem que é mentira: faltam provas. Também não é enganosa, porque não há um fato real distorcido, só uma suposição.

**Como se proteger:** Antes de repassar, pergunte: quem disse isso e onde está escrito? Sem documento, espere o anúncio oficial.

**Cartilha:** Boatos — "Tem cara de boato?" (autor omitido, falta de provas), "Vá direto à fonte da notícia".

---

## Dicas finais ("Antes de compartilhar") — tela do fim da partida
Baseadas no fascículo Boatos (CERT.br):
1. **Origem:** quem publicou? É o perfil ou o site oficial?
2. **Data:** quando isso aconteceu? A foto é de agora?
3. **Contexto:** o local, os números e a manchete batem com o original?
4. **Outras fontes:** veículos confiáveis e agências de checagem falam a mesma coisa?
5. **Na dúvida, não compartilhe.**

## Mensagens do simulador
As mensagens do simulador ("Como um boato se espalha") ficam em `js/simulator-rumors.js` e **não repetem as missões, para o simulador não entregar o gabarito do jogo**. "Checar antes" mostra só o que a checagem encontrou.

| # | Formato | Mensagem | O que a checagem mostra |
|---|---|---|---|
| S1 | Grupo "Moradores do Bairro Centro", *Encaminhada com frequência*, sem imagem | Vai faltar água em Nova Aurora a semana TODA a partir de amanhã! Encham os baldes e repassem! | O site da companhia de água fala só em manutenção de 4 horas, no sábado, em uma rua. |
| S2 | Grupo "Turma 1º Ano", *Encaminhada*, texto "Gente, olha isso que saiu agora!" + documento com logo do IFNMG ("Campus Arinos · Coordenação de Ensino", COMUNICADO Nº 061/2026, "Informamos que, a partir de segunda-feira, o uso do uniforme passa a ser OPCIONAL em todas as atividades do campus, inclusive aulas práticas e laboratórios.", Arinos, 30 de novembro de 2026, Marta Regina Fontoura — Coordenadora de Ensino), faixa SIMULAÇÃO | Gente, olha isso que saiu agora! | O comunicado nº 061 não existe no site oficial do campus. O uso do uniforme continua obrigatório. |
| S3 | Conversa particular, *Encaminhada com frequência*, sem imagem | Feriado extra: segunda-feira será ponto facultativo em todo o estado! Compartilhe! | O Diário Oficial não publicou nada. A mensagem é de 2019 e volta todo ano. |
| S4 | Perfil "@aurora.urgente", sem badge, foto de uma fila longa em uma rodoviária | Olha a fila que tá AGORA na rodoviária! Ninguém tá conseguindo embarcar!! | A foto é de um feriado de 2021, em outra cidade. |
| S5 | Grupo "Pais da Escola Monte Verde", *Encaminhada*, sem imagem | Ônibus escolar NÃO vai rodar amanhã por falta de combustível. Avisem todo mundo! | A Secretaria de Transporte publicou hoje que o transporte funciona normalmente. |

## Banco de ideias para as próximas missões (12)
- **Fácil — Sátira levada a sério:** post de um perfil de humor, compartilhado como notícia. Veredito: Falsa. Cartilha: "Outras fontes de informações falsas".
- **Fácil — Lenda urbana da escola:** "Quem usar o bebedouro do 2º andar…". Veredito: Falsa (lenda urbana).
- **Médio — Vídeo antigo de briga "hoje na escola":** veredito Enganosa. Conferir a data e o uniforme.
- **Médio — Perfil falso de professor:** perfil recém-criado com foto copiada anunciando "prova cancelada". Veredito: Falsa. Cartilha: Redes Sociais (perfis falsos) e Boatos ("Denuncie contas falsas").
- **Difícil — Print de conversa editado:** print com horário e bateria incoerentes. Veredito: Falsa.
- **Difícil — Notícia verdadeira com a data certa, mas em outro país:** veredito Enganosa (contexto de local).
