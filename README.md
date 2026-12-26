# Dedal

Patróns de costura á túa medida, para imprimir na casa a tamaño real (A4, A3 e copistería).

- A aplicación enteira está en `index.html`. `manifest.webmanifest`, `sw.js` e as iconas fan que se poida instalar e usar sen conexión.
- En galego, castelán, catalán e éuscaro.
- Cada deseño gárdase nun código de texto, nun ficheiro ou dentro do propio PDF, nunca nun servidor.
- `DEF1` (en `index.html`) son os valores de partida dos códigos `DEDAL1`: non se deben cambiar, porque os códigos xa gardados dependen deles.
- As peticións de patróns van á táboa `dedal_peticions` de Supabase (proxecto `cousas`). Desde a web só se poden enviar (`dedal_pedir`) e ler as respostas (`dedal_respostas`); o texto orixinal non é público.
- Para responder: encher `titulo` e `resposta` (`{gl,es,ca,eu}`), `codigo` cun deseño se o hai, `respondida = now()`, `estado = 'respondida'` e `publica = true` se debe velo todo o mundo.

by ancho
