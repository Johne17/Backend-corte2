# API de Usuarios - Backend

## ¿Qué es esto?
Es una API (servidor) que guarda información de usuarios. Puedes pedirle la lista de usuarios o agregar uno nuevo.

## ¿Cómo lo uso?

1. Abre la terminal en esta carpeta
2. Escribe: `npm start`
3. El servidor va a funcionar en: http://localhost:3000

## ¿Qué hace?

### Ver usuarios
- Ve a: http://localhost:3000/users
- Te muestra todos los usuarios que hay

### Agregar usuario
- Envía un POST a: http://localhost:3000/users
- Con estos datos:
  - name (nombre)
  - phone (teléfono)
  - email (correo)
  - address (dirección)
  - age (edad)
  - photoUrl (foto)

## ¿Qué tecnologías usa?
- Node.js
- Express

## ¿Cómo instalarlo?
```bash
npm install
```

## ¿Cómo ejecutarlo?
```bash
npm start
```

¡Y listo! Tu API ya está funcionando.