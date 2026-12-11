// Architecture showcase. Each flow is drawn from Praveen's own project stories.
// Nodes sit on a grid (col, row). The diagram transposes on narrow screens.

export type NodeKind = 'source' | 'ingest' | 'storage' | 'compute' | 'bronze' | 'silver' | 'gold' | 'serve' | 'ops';

export interface ArchNode {
  id: string;
  label: string;
  sub?: string;
  col: number;
  row: number;
  kind: NodeKind;
  detail: string;
  credit?: string;
}

export interface ArchFlow {
  id: string;
  title: string;
  kicker: string;
  summary: string;
  cols: number;
  rows: number;
  nodes: ArchNode[];
  edges: [string, string][];
  bands?: { label: string; fromCol: number; toCol: number; kind: NodeKind }[];
  facts: { value: string; label: string }[];
}

export const flows: ArchFlow[] = [
  {
    id: 'edi',
    title: 'One health plan file',
    kicker: 'Azure · Medallion · X12 EDI',
    summary:
      'A monthly enrollment file arrives in X12 EDI, which nobody can query. It follows one path from SFTP to a report, and every step is safe to run again.',
    cols: 8,
    rows: 3,
    bands: [
      { label: 'Bronze', fromCol: 4, toCol: 4, kind: 'bronze' },
      { label: 'Silver', fromCol: 5, toCol: 5, kind: 'silver' },
      { label: 'Gold', fromCol: 6, toCol: 6, kind: 'gold' },
    ],
    nodes: [
      { id: 'sftp', label: 'Health plan SFTP', sub: 'X12 EDI 834', col: 0, row: 1, kind: 'source', detail: 'A health plan such as LA Care sends a monthly enrollment file saying who is covered and when.' },
      { id: 'adf', label: 'Data Factory', sub: 'master + child', col: 1, row: 1, kind: 'ingest', detail: 'Every morning a master and a child pipeline connect to SFTP, find new files, skip anything already loaded, and copy the rest. Passwords stay in Key Vault.' },
      { id: 'kv', label: 'Key Vault', sub: 'secrets', col: 1, row: 0, kind: 'ops', detail: 'Credentials live in Azure Key Vault, never inside the pipeline.' },
      { id: 'adls', label: 'ADLS Gen2', sub: 'landing', col: 2, row: 1, kind: 'storage', detail: 'Files land in ADLS Gen2. An Azure Function App turns EDI into JSON (I used it; I did not build it).', credit: 'Function App built by the platform team' },
      { id: 'flat', label: 'Flatten', sub: 'PySpark notebook', col: 3, row: 1, kind: 'compute', detail: 'One Synapse notebook turns the JSON into flat CSV for every EDI type. Mapping files decide what it reads, so a new field is usually a mapping change, not new code.' },
      { id: 'bronze', label: 'Bronze', sub: 'Delta · load once', col: 4, row: 1, kind: 'bronze', detail: 'CSV loads into a Delta table. Each file loads exactly once, even if the job runs twice. A failed load waits safely for the next run.' },
      { id: 'claims', label: '999 · 277CA · 835', sub: 'claim files', col: 4, row: 2, kind: 'bronze', detail: 'I read the X12 implementation guides and built mappings and Bronze tables for claim acknowledgement, status and payment files. They stop at Bronze until the business rules for Silver are defined.' },
      { id: 'silver', label: 'Silver', sub: 'rules · SCD2', col: 5, row: 1, kind: 'silver', detail: 'Five lines of business each have their own rules. PySpark and Spark SQL turn plan codes into one enrollment status, and Silver keeps the history of every change (SCD Type 2).' },
      { id: 'gold', label: 'Gold', sub: 'coverage periods', col: 6, row: 1, kind: 'gold', detail: 'Gold joins monthly records into continuous coverage periods linked to the patient ID, for about 1.4 million members.' },
      { id: 'serve', label: 'Serverless SQL', sub: 'Power BI · QIP', col: 7, row: 1, kind: 'serve', detail: 'Synapse serverless SQL serves the tables to Power BI and quality reporting. I built the data behind the reports, not the reports themselves.' },
    ],
    edges: [
      ['sftp', 'adf'], ['kv', 'adf'], ['adf', 'adls'], ['adls', 'flat'], ['flat', 'bronze'], ['flat', 'claims'],
      ['bronze', 'silver'], ['silver', 'gold'], ['gold', 'serve'],
    ],
    facts: [
      { value: '1', label: 'notebook for every EDI type' },
      { value: '1×', label: 'each file loads exactly once' },
      { value: '1.4M', label: 'members in Gold' },
    ],
  },
  {
    id: 'oracle',
    title: 'One clinical document',
    kicker: 'Oracle · Synapse · Reconstruction',
    summary:
      'Clinical documents sit in Cerner Millennium on Oracle as compressed bytes split into pieces. This pipeline puts them back together as real files, without losing one.',
    cols: 6,
    rows: 3,
    nodes: [
      { id: 'ora', label: 'Oracle', sub: 'Cerner Millennium', col: 0, row: 1, kind: 'source', detail: 'A live clinical system, so the extract must not disturb it. I studied the tables, their sizes and indexes before anything was built.' },
      { id: 'copy', label: 'Data Factory', sub: 'Parquet copy', col: 1, row: 1, kind: 'ingest', detail: 'A shared extraction framework copies Oracle tables to ADLS as Parquet. A teammate owns it; my part was the source analysis, early design and a nine-stage setup runbook.', credit: 'Framework owned by a teammate' },
      { id: 'br', label: 'Bronze', sub: 'Delta tables', col: 2, row: 1, kind: 'bronze', detail: 'A Synapse notebook loads the Parquet files into Bronze Delta tables.' },
      { id: 'rebuild', label: 'Rebuild', sub: 'reassemble · decode', col: 3, row: 1, kind: 'compute', detail: 'My Synapse pipeline puts each document’s pieces back together, decodes it and checks that it is complete. Moving where the writing happens took it from about 50 to about 900 files a second in DEV.' },
      { id: 'status', label: 'Status table', sub: 'Silver · resume', col: 3, row: 2, kind: 'silver', detail: 'Every document has a status row in a Silver Delta table, so nothing gets lost and a stopped run continues where it stopped. Patient content stays out of the tables.' },
      { id: 'files', label: 'PDF · RTF files', sub: 'ADLS Gen2', col: 4, row: 1, kind: 'storage', detail: 'Each document is saved as a real file in ADLS Gen2.' },
      { id: 'recon', label: 'Reconcile', sub: 'vs Bronze count', col: 5, row: 1, kind: 'gold', detail: 'Every document was reconciled back to the Bronze count. In staging the pipeline wrote about 57 million documents, 3.9 TiB, in about 29 hours.' },
    ],
    edges: [['ora', 'copy'], ['copy', 'br'], ['br', 'rebuild'], ['rebuild', 'status'], ['rebuild', 'files'], ['files', 'recon'], ['status', 'recon']],
    facts: [
      { value: '50 → 900', label: 'files / second (DEV)' },
      { value: '57M', label: 'documents (staging)' },
      { value: '~29 h', label: 'for 3.9 TiB (staging)' },
    ],
  },
  {
    id: 'ops',
    title: 'Keeping the platform healthy',
    kicker: 'Orchestration · Monitoring · Recovery',
    summary:
      'Getting data in is half the job. The platform also has to run every day, stay fast, and recover when something goes wrong.',
    cols: 5,
    rows: 3,
    nodes: [
      { id: 'master', label: 'Master pipeline', sub: 'daily schedule', col: 0, row: 1, kind: 'ingest', detail: 'One master pipeline runs the notebooks in order across 16 child pipelines.' },
      { id: 'children', label: '16 child pipelines', sub: 'per source', col: 1, row: 1, kind: 'compute', detail: 'A child could fail while the master still showed success. That gap is what the failure logger closes.' },
      { id: 'logger', label: 'Failure logger', sub: 'reusable', col: 2, row: 0, kind: 'ops', detail: 'A reusable logger writes a critical log row when a child fails, and the existing alert emails the team.' },
      { id: 'alert', label: 'Alert', sub: 'email to team', col: 3, row: 0, kind: 'serve', detail: 'Failures now reach people instead of hiding behind a green master run.' },
      { id: 'tables', label: 'Delta tables', sub: 'Bronze → Gold', col: 2, row: 1, kind: 'silver', detail: 'A later Bronze load inserted 49 million rows in about 6.7 minutes after fixing broadcast joins and a logging step that added 9+ hours.' },
      { id: 'cluster', label: 'Liquid clustering', sub: 'config-driven', col: 3, row: 1, kind: 'gold', detail: 'Rolled out to 159 tables and 596 GB in staging with no failures. Each rebuild was checked to prove no data changed.' },
      { id: 'optimize', label: 'OPTIMIZE · VACUUM', sub: '60-day retention', col: 4, row: 1, kind: 'gold', detail: 'A config-driven OPTIMIZE job reached 213 staging tables, with 60-day retention and VACUUM.' },
      { id: 'restore', label: 'RESTORE', sub: 'undo a bad file', col: 2, row: 2, kind: 'bronze', detail: 'A one-call recovery method uses Delta history and RESTORE to remove a bad file from Bronze and roll Silver and Gold back. It passed all of its test suites.' },
    ],
    edges: [['master', 'children'], ['children', 'logger'], ['logger', 'alert'], ['children', 'tables'], ['tables', 'cluster'], ['cluster', 'optimize'], ['tables', 'restore']],
    facts: [
      { value: '49M', label: 'rows in ~6.7 min' },
      { value: '159', label: 'tables clustered (staging)' },
      { value: '213', label: 'tables optimized (staging)' },
    ],
  },
  {
    id: 'spotify',
    title: 'Serverless music data',
    kicker: 'AWS · Serverless ETL · Project',
    summary:
      'A personal project: an AWS serverless pipeline that extracts Spotify data, transforms it, and makes it queryable in a lake.',
    cols: 6,
    rows: 3,
    nodes: [
      { id: 'api', label: 'Spotify API', sub: 'source', col: 0, row: 1, kind: 'source', detail: 'Data pulled from the Spotify API with Python.' },
      { id: 'cw', label: 'CloudWatch', sub: 'daily trigger', col: 1, row: 0, kind: 'ops', detail: 'A scheduled CloudWatch rule triggers the extraction.' },
      { id: 'lx', label: 'Lambda', sub: 'extract', col: 1, row: 1, kind: 'compute', detail: 'A Lambda function extracts the raw data.' },
      { id: 's3raw', label: 'S3', sub: 'raw zone', col: 2, row: 1, kind: 'bronze', detail: 'Raw JSON lands in S3. Its object-put event triggers the transformation.' },
      { id: 'lt', label: 'Lambda', sub: 'transform', col: 3, row: 1, kind: 'compute', detail: 'A second Lambda cleans and reshapes the data into tables.' },
      { id: 's3t', label: 'S3', sub: 'transformed', col: 4, row: 1, kind: 'silver', detail: 'Transformed data is stored back in the lake.' },
      { id: 'glue', label: 'Glue Crawler', sub: 'catalog', col: 4, row: 2, kind: 'ops', detail: 'A Glue Crawler infers the schema into the Data Catalog.' },
      { id: 'athena', label: 'Athena', sub: 'analytics', col: 5, row: 1, kind: 'serve', detail: 'Athena queries the lake with SQL.' },
    ],
    edges: [['api', 'lx'], ['cw', 'lx'], ['lx', 's3raw'], ['s3raw', 'lt'], ['lt', 's3t'], ['s3t', 'glue'], ['glue', 'athena'], ['s3t', 'athena']],
    facts: [
      { value: '0', label: 'servers to manage' },
      { value: '2', label: 'Lambda stages' },
      { value: 'SQL', label: 'straight over S3' },
    ],
  },
];
