node('ubuntu-agent-01') {

    stage('Clone Repo') {
        cleanWs()

        git(
            branch: 'sonarqube-dev',
            credentialsId: 'ubuntu-jenkins',
            url: 'https://github.com/newaigen32/aigen.git'
        )
    }

    stage('Run CI YAML') {

        def config = readYaml file: 'cicd/ci-build.yaml'

        config.pipeline.stages.each { pipelineStage ->

            stage(pipelineStage.name) {

                if (pipelineStage.type == 'shell') {

                    dir(pipelineStage.workingDirectory ?: '.') {

                        pipelineStage.commands.each { command ->
                            sh command
                        }
                    }

                } else if (pipelineStage.type == 'sonarqube') {

                    withSonarQubeEnv('SonarQube') {

                        pipelineStage.commands.each { command ->
                            sh command
                        }
                    }

                } else if (pipelineStage.type == 'quality-gate') {

                    timeout(
                        time: pipelineStage.timeoutMinutes,
                        unit: 'MINUTES'
                    ) {

                        waitForQualityGate(
                            abortPipeline: pipelineStage.abortPipeline
                        )
                    }
                }
            }
        }
    }
}
