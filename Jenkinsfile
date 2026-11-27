pipeline {
    agent any
    options { skipDefaultCheckout(true); timestamps(); disableConcurrentBuilds() }
    triggers { pollSCM('H/2 * * * *') }
    stages {
        stage('1. Clonaci�n del repositorio') { steps { checkout scm } }
        stage('2. Instalaci�n de dependencias') {
            steps { script { if (isUnix()) { sh 'npm ci --no-audit --no-fund' } else { bat 'npm ci --no-audit --no-fund' } } }
        }
        stage('3. Ejecuci�n de pruebas b�sicas') {
            steps { script { if (isUnix()) { sh 'npm test' } else { bat 'npm test' } } }
        }
        stage('4. Construcci�n del proyecto') {
            steps { script { if (isUnix()) { sh 'npm run build' } else { bat 'npm run build' } } }
        }
        stage('5. Simulaci�n de despliegue') {
            steps { script { if (isUnix()) { sh 'npm run deploy' } else { bat 'npm run deploy' } } }
        }
    }
    post { success { archiveArtifacts artifacts: 'dist/**,deploy-preview/**', fingerprint: true } }
}
