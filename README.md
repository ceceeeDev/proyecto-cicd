# Mis tareas: proyecto CI/CD

Aplicación web de tareas: agregar, completar, reactivar y eliminar. Guarda los datos en localStorage. Node.js 22 o superior, HTML, CSS y módulos JavaScript; sin dependencias externas.

## Ejecución local

```sh
npm ci --no-audit --no-fund
npm test
npm run build
npm run deploy
npm start
```

Abrir http://127.0.0.1:3000. También se puede abrir `dist/index.html` directamente en el navegador. La construcción copia los módulos y recursos estáticos a `dist/` e integra el CSS y JavaScript en el HTML para permitir esta vista sin servidor. La simulación verifica los archivos y los copia a `deploy-preview/`, con un manifiesto que identifica el ambiente de pruebas. No publica en un servidor.

## Pruebas

`node:test` comprueba adición, normalización del título, rechazo de entradas vacías o demasiado largas, identificadores repetidos, completar/reactivar, eliminación selectiva e identificadores inexistentes. La interfaz utiliza las mismas funciones probadas en `src/tasks.js`.

## GitHub Actions

`.github/workflows/ci.yml` se activa en cada push, pull request o ejecución manual. Clona, instala, prueba, construye y simula el despliegue. Si una etapa falla, las siguientes no se ejecutan. Conserva los archivos generados como artefacto.

## Jenkins

El `Jenkinsfile` necesita los complementos Pipeline, Git y NodeJS. En **Manage Jenkins > Tools**, agregar una instalación NodeJS llamada exactamente `Node22`, seleccionar una versión 22.x y activar la instalación automática. Crear un trabajo de tipo Pipeline, seleccionar **Pipeline script from SCM**, Git, la URL de este repositorio, rama `*/main` y ruta `Jenkinsfile`. Ejecutar una primera construcción. A partir de ella se registra Poll SCM cada dos minutos; Jenkins debe permanecer encendido para detectar nuevos commits.

Se incluyen comandos compatibles con agentes Windows y Linux. El agente debe disponer de Node.js: la imagen básica `jenkins/jenkins:lts` por sí sola no lo proporciona. En la demostración local se usa Node.js 22.15.0 y la instalación `Node22` se guarda en `/tmp/jenkins-node22`, dentro del contenedor, para evitar extraer sus archivos en la carpeta compartida de Windows. `infra/Dockerfile` también permite preparar una imagen con Node.js y los plugins necesarios.

```sh
docker build -t jenkins-cicd ./infra
docker run -d --name jenkins-cicd -p 127.0.0.1:8080:8080 -v jenkins_cicd_home:/var/jenkins_home jenkins-cicd
```

Abrir http://127.0.0.1:8080 y completar el asistente inicial. La contraseña inicial se consulta localmente; no debe publicarse ni incluirse en capturas.

## Etapas de ambos pipelines

1. Clonación del repositorio.
2. Instalación: `npm ci` valida el lockfile; no se descargan paquetes externos porque la aplicación utiliza las APIs de Node.js.
3. Pruebas: `npm test`.
4. Construcción: `npm run build` genera `dist/`.
5. Simulación: `npm run deploy` muestra **Despliegue realizado correctamente en ambiente de pruebas**.

Los archivos de configuración describen los pipelines; su existencia por sí sola no demuestra una ejecución exitosa. Las evidencias de cada ejecución deben obtenerse en la herramienta correspondiente.
