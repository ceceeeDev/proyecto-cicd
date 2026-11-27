# Mis tareas: proyecto CI/CD

Aplicaci�n web de tareas: agregar, completar, reactivar y eliminar. Guarda los datos en localStorage. Node.js 22 o superior, HTML, CSS y m�dulos JavaScript; sin dependencias externas.

## Ejecuci�n local

```sh
npm ci --no-audit --no-fund
npm test
npm run build
npm run deploy
npm start
```

Abrir http://127.0.0.1:3000. La construcci�n copia los m�dulos y recursos est�ticos a `dist/`. La simulaci�n verifica los archivos y los copia a `deploy-preview/`, con un manifiesto que identifica el ambiente de pruebas. No publica en un servidor.

## Pruebas

`node:test` comprueba adici�n, normalizaci�n del t�tulo, rechazo de entradas vac�as o demasiado largas, identificadores repetidos, completar/reactivar, eliminaci�n selectiva e identificadores inexistentes. La interfaz utiliza las mismas funciones probadas en `src/tasks.js`.

## GitHub Actions

`.github/workflows/ci.yml` se activa en cada push, pull request o ejecuci�n manual. Clona, instala, prueba, construye y simula el despliegue. Si una etapa falla, las siguientes no se ejecutan. Conserva los archivos generados como artefacto.

## Jenkins

El `Jenkinsfile` necesita un agente con Git, Node.js 22 y npm en PATH. Crear un trabajo de tipo Pipeline, seleccionar **Pipeline script from SCM**, Git, la URL de este repositorio, rama `*/main` y ruta `Jenkinsfile`. Ejecutar una primera construcci�n. A partir de ella se registra Poll SCM cada dos minutos; Jenkins debe permanecer encendido para detectar nuevos commits.

Se incluyen comandos compatibles con agentes Windows y Linux. El agente debe disponer de Node.js: la imagen b�sica `jenkins/jenkins:lts` por s� sola no lo proporciona. `infra/Dockerfile` prepara una imagen con Node.js y plugins Pipeline y Git.

```sh
docker build -t jenkins-cicd ./infra
docker run -d --name jenkins-cicd -p 127.0.0.1:8080:8080 -v jenkins_cicd_home:/var/jenkins_home jenkins-cicd
```

Abrir http://127.0.0.1:8080 y completar el asistente inicial. La contrase�a inicial se consulta localmente; no debe publicarse ni incluirse en capturas.

## Etapas de ambos pipelines

1. Clonaci�n del repositorio.
2. Instalaci�n: `npm ci` valida el lockfile; no se descargan paquetes externos porque la aplicaci�n utiliza las APIs de Node.js.
3. Pruebas: `npm test`.
4. Construcci�n: `npm run build` genera `dist/`.
5. Simulaci�n: `npm run deploy` muestra **Despliegue realizado correctamente en ambiente de pruebas**.

Los archivos de configuraci�n describen los pipelines; su existencia por s� sola no demuestra una ejecuci�n exitosa. Las evidencias de cada ejecuci�n deben obtenerse en la herramienta correspondiente.
