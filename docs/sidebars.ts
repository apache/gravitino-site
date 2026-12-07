/*
 * Licensed to the Apache Software Foundation (ASF) under one
 * or more contributor license agreements.  See the NOTICE file
 * distributed with this work for additional information
 * regarding copyright ownership.  The ASF licenses this file
 * to you under the Apache License, Version 2.0 (the
 * "License"); you may not use this file except in compliance
 * with the License.  You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing,
 * software distributed under the License is distributed on an
 * "AS IS" BASIS, WITHOUT WARRANTIES OR CONDITIONS OF ANY
 * KIND, either express or implied.  See the License for the
 * specific language governing permissions and limitations
 * under the License.
 */

import type {SidebarsConfig} from '@docusaurus/plugin-content-docs';
import apiDocSidebar from './api/rest/sidebar'

const fs = require('fs')
const currentVersion = fs.readFileSync('CURRENT_VERSION', 'utf-8').replace(/\n/g, '').trim()

// Check https://docusaurus.io/docs/sidebar/ for more information.
const sidebars: SidebarsConfig = {
  docs: [
    {
      id: 'index',
      label: 'What\'s Apache Gravitino?',
      type: 'doc'
    },
    {
      id: 'overview',
      label: 'Overview',
      type: 'doc'
    },
    {
      label: 'Getting started',
      type: 'category',
      items: [
        {
          id: 'getting-started/index',
          label: 'Overview',
          type: 'doc'
        },
        {
          id: 'getting-started/hive',
          label: 'Installing Apache Hive',
          type: 'doc'
        },
        {
          id: 'getting-started/aws-remote-access',
          label: 'Remote Access on AWS',
          type: 'doc'
        },
        {
          id: 'getting-started/playground',
          label: 'Installing Apache Gravitino Playground',
          type: 'doc'
        },
      ]
    },
    {
      label: 'Install',
      type: 'category',
      items: [
        {
          id: 'how-to-install',
          label: 'How to install Gravitino',
          type: 'doc'
        },
        {
          id: 'chart',
          label: 'Install Gravitino on Kubernetes',
          type: 'doc'
        },
        {
          id: 'iceberg-rest-catalog-chart',
          label: 'Install Iceberg Rest catalog server on Kubernetes',
          type: 'doc'
        }
      ]
    },
    {
      id: 'iceberg-rest-service',
      label: 'Iceberg REST catalog service',
      type: 'doc'
    },
    {
      label: 'Lance REST service',
      type: 'category',
      link: {
        type: 'doc',
        id: 'lance-rest-service'
      },
      items: [
        {
          id: 'lance-rest-integration',
          type: 'doc',
          label: 'Lance integration'
        },
        {
          id: 'lance-rest-server-chart',
          type: 'doc',
          label: 'Install Lance REST Server on Kubernetes'
        }
      ]
    },
    {
      id: 'gravitino-mcp-server',
      label: 'Gravitino MCP server',
      type: 'doc'
    },
    {
      id: 'webui',
      label: 'Web UI',
      type: 'doc'
    },
    {
      id: 'webui-v2',
      label: 'Web UI v2',
      type: 'doc'
    },
    {
      label: 'Catalogs',
      type: 'category',
      items: [
        {
          label: 'Relational',
          type: 'category',
          items: [
            {
              id: 'jdbc-clickhouse-catalog',
              label: 'ClickHouse catalog',
              type: 'doc'
            },
            {
              id: 'jdbc-doris-catalog',
              label: 'Doris catalog',
              type: 'doc'
            },
            {
              label: 'Generic Lakehouse Catalog',
              type: 'category',
              link: {
                type: 'doc',
                id: 'lakehouse-generic-catalog'
              },
              items: [
                {
                  id: 'lakehouse-generic-lance-table',
                  label: 'Lance table support',
                  type: 'doc'
                },
                {
                  id: 'lakehouse-generic-delta-table',
                  label: 'Delta table support',
                  type: 'doc'
                }
              ]
            },
            {
              id: 'aws-glue-catalog',
              label: 'Glue catalog',
              type: 'doc'
            },
            {
              label: 'Hive catalog',
              type: 'category',
              link: {
                type: 'doc',
                id: 'apache-hive-catalog'
              },
              items: [
                {
                  id: 'hive-catalog-with-cloud-storage',
                  label: 'Hive catalog with cloud storage',
                  type: 'doc'
                }
              ]
            },
            {
              id: 'jdbc-hologres-catalog',
              label: 'Hologres catalog',
              type: 'doc'
            },
            {
              id: 'lakehouse-hudi-catalog',
              label: 'Hudi catalog',
              type: 'doc'
            },
            {
              id: 'lakehouse-iceberg-catalog',
              label: 'Iceberg catalog',
              type: 'doc'
            },
            {
              id: 'jdbc-mysql-catalog',
              label: 'MySQL catalog',
              type: 'doc'
            },
            {
              id: 'jdbc-oceanbase-catalog',
              label: 'OceanBase catalog',
              type: 'doc'
            },
            {
              id: 'lakehouse-paimon-catalog',
              label: 'Paimon catalog',
              type: 'doc'
            },
            {
              id: 'jdbc-postgresql-catalog',
              label: 'PostgreSQL catalog',
              type: 'doc'
            },
            {
              id: 'jdbc-starrocks-catalog',
              label: 'StarRocks catalog',
              type: 'doc'
            },
          ]
        },
        {
          label: 'Fileset',
          type: 'category',
          items: [
            {
              id: 'fileset-catalog-index',
              label: 'Fileset catalog index',
              type: 'doc'
            },
            {
              id: 'fileset-catalog',
              label: 'Fileset catalog',
              type: 'doc'
            },
            {
              id: 'fileset-catalog-with-s3',
              label: 'Fileset catalog with s3',
              type: 'doc'
            },
            {
              id: 'fileset-catalog-with-gcs',
              label: 'Fileset catalog with gcs',
              type: 'doc'
            },
            {
              id: 'fileset-catalog-with-oss',
              label: 'Fileset catalog with oss',
              type: 'doc'
            },
            {
              id: 'fileset-catalog-with-cos',
              label: 'Fileset catalog with COS',
              type: 'doc'
            },
            {
              id: 'fileset-catalog-with-adls',
              label: 'Fileset catalog with adls',
              type: 'doc'
            }
          ]
        },
        {
          label: 'Messaging',
          type: 'category',
          items: [
            {
              id: 'kafka-catalog',
              label: 'Kafka catalog',
              type: 'doc'
            }
          ]
        },
        {
          label: 'Model',
          type: 'category',
          items: [
            {
              id: 'model-catalog',
              label: 'Model catalog',
              type: 'doc'
            }
          ]
        }
      ]
    },
    {
      label: 'Sematics',
      type: 'category',
      items: [
        {
          id: 'domains',
          label: 'Domains',
          type: 'doc'
        },
        {
          id: 'business-glossary',
          label: 'Business Glossary',
          type: 'doc'
        },
        {
          id: 'knowledge-base-articles',
          label: 'Knowledge base articles',
          type: 'doc'
        },
        {
          id: 'semantic-models',
          label: 'Semantic models',
          type: 'doc'
        },
        {
          id: 'ontologies-and-mappings',
          label: 'Ontologies and mappings',
          type: 'doc'
        },
        {
          id: 'manage-domains-in-gravitino',
          label: 'Manage domains in Gravitino',
          type: 'doc'
        },
        {
          id: 'manage-glossary-terms-in-gravitino',
          label: 'Manage glossary terms in Gravitino',
          type: 'doc'
        },
        {
          id: 'manage-semantic-model-metadata-using-gravitino',
          label: 'Manage semantic model metadata',
          type: 'doc'
        },
        {
          id: 'manage-ontologies-and-mappings-in-gravitino',
          label: 'Manage ontologies and mappings',
          type: 'doc'
        },
      ]
    },
    {
      label: 'Table Maintenance Service',
      type: 'category',
      items: [
        {
          id: 'table-maintenance-service/optimizer',
          label: 'Optimizer',
          type: 'doc'
        },
        {
          id: 'table-maintenance-service/optimizer-cli-reference',
          label: 'Optimizer CLI reference',
          type: 'doc'
        },
        {
          id: 'table-maintenance-service/optimizer-configuration',
          label: 'Optimizer configuration',
          type: 'doc'
        },
        {
          id: 'table-maintenance-service/optimizer-extension-guide',
          label: 'Optimizer extension guide',
          type: 'doc'
        },
        {
          id: 'table-maintenance-service/optimizer-troubleshooting',
          label: 'Optimizer troubleshooting',
          type: 'doc'
        },
        {
          id: 'iceberg-compaction-policy',
          label: 'Iceberg compaction policy',
          type: 'doc'
        },
        {
          id: 'iceberg-orphan-file-removal-policy',
          label: 'Iceberg orphan file removal policy',
          type: 'doc'
        },
        {
          id: 'iceberg-rewrite-manifests-policy',
          label: 'Iceberg rewrite manifests policy',
          type: 'doc'
        },
        {
          id: 'iceberg-snapshot-expiration-policy',
          label: 'Iceberg snapshot expiration policy',
          type: 'doc'
        },
        {
          id: 'table-maintenance-service/service',
          label: 'Service',
          type: 'doc'
        }
      ]
    },
    {
      label: 'Engine Connectivity',
      type: 'category',
      items: [
        {
          label: 'Gravitino Engine Connectors',
          type: 'category',
          items: [
            {
              label: 'Trino',
              type: 'category',
              items: [
                {
                  id: 'trino-connector/index',
                  label: 'Index',
                  type: 'doc'
                },
                {
                  id: 'trino-connector/trino-connector',
                  label: 'Overview',
                  type: 'doc'
                },
                {
                  id: 'trino-connector/requirements',
                  label: 'Requirements',
                  type: 'doc'
                },
                {
                  id: 'trino-connector/installation',
                  label: 'Installation',
                  type: 'doc'
                },
                {
                  id: 'trino-connector/configuration',
                  label: 'Configuration',
                  type: 'doc'
                },
                {
                  id: 'trino-connector/authentication',
                  label: 'Authentication',
                  type: 'doc'
                },
                {
                  label: 'Supported catalogs',
                  type: 'category',
                  items: [
                    {
                      id: 'trino-connector/supported-catalog',
                      label: 'Introduction',
                      type: 'doc'
                    },
                    {
                      id: 'trino-connector/catalog-glue',
                      label: 'Glue',
                      type: 'doc'
                    },
                    {
                      id: 'trino-connector/catalog-hive',
                      label: 'Hive',
                      type: 'doc'
                    },
                    {
                      id: 'trino-connector/catalog-iceberg',
                      label: 'Iceberg',
                      type: 'doc'
                    },
                    {
                      id: 'trino-connector/catalog-mysql',
                      label: 'MySQL',
                      type: 'doc'
                    },
                    {
                      id: 'trino-connector/catalog-postgresql',
                      label: 'PostgreSQL',
                      type: 'doc'
                    }
                  ]
                },
                {
                  id: 'trino-connector/sql-support',
                  label: 'Supported SQL',
                  type: 'doc'
                },
                {
                  id: 'trino-connector/udf-support',
                  label: 'UDF Support',
                  type: 'doc'
                },
                {
                  id: 'trino-connector/trino-cascading-query',
                  label: 'Trino cascading query',
                  type: 'doc'
                },
                {
                  id: 'trino-connector/development',
                  label: 'Development',
                  type: 'doc'
                }
              ]
            },
            {
              label: 'Spark',
              type: 'category',
              items: [
                {
                  id: 'spark-connector/spark-connector',
                  label: 'Overview',
                  type: 'doc'
                },
                {
                  id: 'spark-connector/spark-catalog-glue',
                  label: 'Glue',
                  type: 'doc'
                },
                {
                  id: 'spark-connector/spark-catalog-hive',
                  label: 'Hive',
                  type: 'doc'
                },
                {
                  id: 'spark-connector/spark-catalog-iceberg',
                  label: 'Iceberg',
                  type: 'doc'
                },
                {
                  id: 'spark-connector/spark-catalog-jdbc',
                  label: 'JDBC',
                  type: 'doc'
                },
                {
                  id: 'spark-connector/spark-catalog-paimon',
                  label: 'Paimon',
                  type: 'doc'
                },
                {
                  id: 'spark-connector/spark-connector-udf',
                  label: 'User-defined functions',
                  type: 'doc'
                },
                {
                  id: 'spark-connector/spark-authentication-with-gravitino',
                  label: 'Authentication',
                  type: 'doc'
                },
                {
                  id: 'spark-connector/spark-rest-catalog-discovery',
                  label: 'REST catalog discovery',
                  type: 'doc'
                },
                {
                  id: 'spark-connector/spark-integration-test',
                  label: 'Integration test',
                  type: 'doc'
                }
              ]
            },
            {
              label: 'Flink',
              type: 'category',
              items: [
                {
                  id: 'flink-connector/flink-connector',
                  label: 'Overview',
                  type: 'doc'
                },
                {
                  id: 'flink-connector/flink-catalog-hive',
                  label: 'Hive',
                  type: 'doc'
                },
                {
                  id: 'flink-connector/flink-catalog-iceberg',
                  label: 'Iceberg',
                  type: 'doc'
                },
                {
                  id: 'flink-connector/flink-catalog-paimon',
                  label: 'Paimon',
                  type: 'doc'
                },
                {
                  id: 'flink-connector/flink-catalog-jdbc',
                  label: 'JDBC',
                  type: 'doc'
                },
                {
                  id: 'flink-connector/flink-authentication-with-gravitino',
                  label: 'Authentication',
                  type: 'doc'
                }
              ]
            },
            {
              id: 'daft-connector/daft-connector',
              label: 'Daft',
              type: 'doc'
            }
          ]
        },
        {
          label: 'Iceberg REST',
          type: 'category',
          items: [
            {
              id: 'iceberg-rest-engine/trino',
              label: 'Trino',
              type: 'doc'
            },
            {
              id: 'iceberg-rest-engine/spark',
              label: 'Spark',
              type: 'doc'
            },
            {
              id: 'iceberg-rest-engine/flink',
              label: 'Flink',
              type: 'doc'
            },
            {
              id: 'iceberg-rest-engine/doris',
              label: 'Doris',
              type: 'doc'
            },
            {
              id: 'iceberg-rest-engine/starrocks',
              label: 'StarRocks',
              type: 'doc'
            },
            {
              id: 'iceberg-rest-engine/pyiceberg',
              label: 'PyIceberg',
              type: 'doc'
            },
            {
              id: 'iceberg-rest-engine/ray',
              label: 'Ray',
              type: 'doc'
            }
          ]
        }
      ]
    },
    {
      label: 'Server administration',
      type: 'category',
      items: [
        {
          id: 'gravitino-server-config',
          label: 'Configurations',
          type: 'doc'
        },
        {
          id: 'metrics',
          label: 'Metrics',
          type: 'doc'
        },
        {
          id: 'how-to-use-relational-backend-storage',
          label: 'How to use relational backend storage',
          type: 'doc'
        },
        {
          id: 'health-and-readiness',
          label: 'Health and readiness',
          type: 'doc'
        },
        {
          id: 'cli',
          label: 'Command line interface',
          type: 'doc'
        }
      ]
    },
    {
      label: 'Lineage',
      type: 'category',
      items: [
        {
          id: 'lineage/lineage',
          label: 'Overview',
          type: 'doc'
        },
        {
          id: 'lineage/gravitino-spark-lineage',
          label: 'Gravitino Spark Lineage support',
          type: 'doc'
        },
        {
          id: 'lineage/gravitino-server-lineage',
          label: 'Gravitino Server Lineage support',
          type: 'doc'
        },
        {
          id: 'lineage/gravitino-flink-lineage',
          label: 'Gravitino Flink Lineage support',
          type: 'doc'
        }
      ]
    },
    {
      label: 'Security',
      type: 'category',
      items: [
        {
          id: 'security/access-control',
          label: 'Access Control',
          type: 'doc'
        },
        {
          id: 'security/authorization-pushdown',
          label: 'Authorization Push-down',
          type: 'doc'
        },
        {
          id: 'security/local-users-and-groups',
          label: 'Local Users and Groups',
          type: 'doc'
        },
        {
          id: 'security/how-to-authenticate',
          label: 'How to authenticate',
          type: 'doc'
        },
        {
          id: 'security/how-to-use-cors',
          label: 'How to use CORS',
          type: 'doc'
        },
        {
          id: 'security/how-to-use-https',
          label: 'How to use HTTPS',
          type: 'doc'
        },
        {
          id: 'security/credential-vending',
          label: 'Credential Vending',
          type: 'doc'
        },
        {
          id: 'security/secret-manager',
          label: 'Secret manager',
          type: 'doc'
        }
      ]
    },
    {
      label: 'Gravitino playground',
      type: 'category',
      items: [
        {
          id: 'how-to-use-the-playground',
          label: 'Use Gravitino playground',
          type: 'doc'
        },
        {
          label: 'Install on AWS or GCP',
          type: 'link',
          href: `/docs/${currentVersion}/getting-started/aws-remote-access`
        }
      ]
    },
    {
      label: 'Programming guides',
      type: 'category',
      items: [
        {
          id: 'metalakes',
          label: 'Metalakes',
          type: 'doc'
        },
        {
          id: 'catalogs-and-schemas',
          label: 'Catalogs and schemas',
          type: 'doc'
        },
        {
          id: 'tables-and-views',
          label: 'Tables and views',
          type: 'doc'
        },
        {
          id: 'partitions',
          label: 'Partitions',
          type: 'doc'
        },
        {
          id: 'filesets',
          label: 'Filesets',
          type: 'doc'
        },
        {
          id: 'functions',
          label: 'Functions',
          type: 'doc'
        },
        {
          id: 'topics',
          label: 'Topics',
          type: 'doc'
        },
        {
          id: 'tags',
          label: 'Tags',
          type: 'doc'
        },
        {
          id: 'policies',
          label: 'Policies',
          type: 'doc'
        },
        {
          id: 'jobs',
          label: 'Jobs',
          type: 'doc'
        },
        {
          id: 'statistics',
          label: 'Statistics',
          type: 'doc'
        },
        {
          id: 'expression',
          label: 'Expression system',
          type: 'doc'
        },
        {
          id: 'table-partitioning-distribution-sort-order-indexes',
          label: 'Table partitioning, distribution, sort ordering and indexes',
          type: 'doc'
        },
        {
          id: 'jdbc-catalog-connection-validation',
          label: 'JDBC catalog connection validation',
          type: 'doc'
        },
        {
          id: 'k8s-job-executor',
          label: 'Kubernetes job executor',
          type: 'doc'
        },
        {
          id: 'local-job-executor',
          label: 'Local job executor',
          type: 'doc'
        },
        {
          id: 'development/custom-job-executor',
          label: 'Custom job executor',
          type: 'doc'
        },
        {
          id: 'development/custom-partition-storage',
          label: 'Custom partition storage',
          type: 'doc'
        },
        {
          id: 'manage-metalake-using-gravitino',
          label: 'Manage metalake',
          type: 'doc'
        },
        {
          id: 'manage-catalogs-and-schemas',
          label: 'Manage catalogs and schemas',
          type: 'doc'
        },
        {
          id: 'manage-relational-metadata-using-gravitino',
          label: 'Manage relational metadata',
          type: 'doc'
        },
        {
          id: 'manage-table-partition-using-gravitino',
          label: 'Manage table partition',
          type: 'doc'
        },
        {
          id: 'manage-view-metadata-using-gravitino',
          label: 'Manage view metadata',
          type: 'doc'
        },
        {
          id: 'manage-fileset-metadata-using-gravitino',
          label: 'Manage fileset metadata',
          type: 'doc'
        },
        {
          id: 'manage-messaging-metadata-using-gravitino',
          label: 'Manage messaging metadata',
          type: 'doc'
        },
        {
          id: 'manage-model-metadata-using-gravitino',
          label: 'Manage model metadata',
          type: 'doc'
        },
        {
          id: 'manage-user-defined-function-using-gravitino',
          label: 'Manage user defined function',
          type: 'doc'
        },
        {
          id: 'manage-tags-in-gravitino',
          label: 'Manage tags in Gravitino',
          type: 'doc'
        },
        {
          id: 'manage-jobs-in-gravitino',
          label: 'Manage jobs in Gravitino',
          type: 'doc'
        },
        {
          id: 'manage-policies-in-gravitino',
          label: 'Manage policies in Gravitino',
          type: 'doc'
        },
        {
          id: 'manage-statistics-in-gravitino',
          label: 'Manage statistics in Gravitino',
          type: 'doc'
        },
        {
          id: 'how-to-use-gvfs',
          label: 'Use Gravitino Virtual File System with Filesets',
          type: 'doc'
        },
        {
          id: 'how-to-use-python-client',
          label: 'Use Gravitino Python Client',
          type: 'doc'
        },
        {
          id: 'how-to-use-gravitino-client',
          label: 'Use Apache Gravitino client',
          type: 'doc'
        },
        {
          label: 'Gravitino Open API',
          type: 'category',
          items: [...apiDocSidebar]
        },
        {
          label: 'Gravitino Java doc',
          type: 'link',
          href: `pathname:///docs/${currentVersion}/api/java/index.html`
        },
        {
          label: 'Gravitino Python doc',
          type: 'link',
          href: `pathname:///docs/${currentVersion}/api/python/index.html`
        }
      ]
    },
    {
      label: 'Development guides',
      type: 'category',
      items: [
        {
          id: 'how-to-build',
          label: 'How to build',
          type: 'doc'
        },
        {
          id: 'how-to-test',
          label: 'How to test',
          type: 'doc'
        },
        {
          id: 'how-to-sign-releases',
          label: 'How to sign and verify',
          type: 'doc'
        },
        {
          id: 'publish-docker-images',
          label: 'Publish Docker images',
          type: 'doc'
        },
        {
          id: 'docker-image-details',
          label: 'Docker image details',
          type: 'doc'
        },
        {
          id: 'how-to-upgrade',
          label: 'How to upgrade',
          type: 'doc'
        },
        {
          id: 'migration-guide',
          label: 'Migration guide',
          type: 'doc'
        },
      ]
    },
    'glossary'
  ],
};

export default sidebars;
