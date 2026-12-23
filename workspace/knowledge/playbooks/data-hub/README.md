# Data Hub Solution Playbooks

Use Data Hub when customers need custom business data, an integration landing zone, or analysis/workflows over structured records. Keep the row meaning, identity key and source of truth explicit.

| Use case | Playbook |
|---|---|
| Model custom records (appointments, warranties, surveys) | [custom-data-model.md](custom-data-model.md) |
| Connect POS/commerce sources and synchronize | [sync-and-source-of-truth.md](sync-and-source-of-truth.md) |
| Analyze records and create dashboards with AI | [ai-analysis.md](ai-analysis.md) |
| Nhập file có kiểm soát và đối soát dữ liệu | [safe-file-import-and-reconciliation.md](safe-file-import-and-reconciliation.md) |

## Discovery prompts

- What does one row represent, which system owns it, and what customer key links it?
- Which fields need filters/calculations? Choose appropriate types before loading data.
- What is the flow direction, update frequency, conflict rule, history/backfill and expected volume?
- Who may read/export/edit/delete the records and how will the data be used?

## Sources

- [Data Hub overview](../../raw/documentation/data-hub-tong-quan.md)
- [Create tables](../../raw/documentation/data-hub-tao-bang.md)
- [Connect and sync](../../raw/documentation/data-hub-ket-noi-dong-bo.md)
- [Import/export](../../raw/documentation/data-hub-nhap-xuat.md)
- [AI assistant](../../raw/documentation/data-hub-tro-ly-ai.md)
