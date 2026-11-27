pipeline {
    agent any
    tools { nodejs 'Node22' }
    options { skipDefaultCheckout(true); timestamps(); disableConcurrentBuilds() }
    triggers { pollSCM('H/2 * * * *') }
    stages {
        stage('1. Clonación del repositorio') { steps { checkout scm } }
        stage('2. Instalación de dependencias') {
            steps { script { if (isUnix()) { sh 'npm ci --no-audit --no-fund' } else { bat 'npm ci --no-audit --no-fund' } } }
        }
        stage('3. Ejecución de pruebas básicas') {
            steps { script { if (isUnix()) { sh 'npm test' } else { bat 'npm test' } } }
        }
        stage('4. Construcción del proyecto') {
            steps { script { if (isUnix()) { sh 'npm run build' } else { bat 'npm run build' } } }
        }
        stage('5. Simulación de despliegue') {
            steps { script { if (isUnix()) { sh 'npm run deploy' } else { bat 'npm run deploy' } } }
        }
    }
    post { success { archiveArtifacts artifacts: 'dist/**,deploy-preview/**', fingerprint: true } }
}
