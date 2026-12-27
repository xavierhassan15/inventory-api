pipeline {
    agent any

    stages {
        stage('Install Dependencies') {
            steps {
                sh 'npm ci'
            }
        }
        stage('Test') {
            steps {
                sh 'npm test'
            }
        }
        stage('Build Docker Image') {
            steps {
                sh 'docker build -t inventory-api .'
            }
        }
        stage('Deploy') {
            steps {
                sh 'docker rm -f inventory-api || true'
                sh 'docker run -d --name inventory-api -p 3000:3000 --restart unless-stopped inventory-api'
            }
        }
    }
}
