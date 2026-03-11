# Architecture Overview

## f-fida Content Platform

This project separates frontend content rendering from the CMS logic.
API calls are routed explicitly via Domain-driven Modules. 

```mermaid
graph TD
    A[Public Next/React User] --> B[PHP REST API Core]
    C[React CMS Admin] --> B
    B --> D[Module: Articles]
    B --> E[Module: Media]
    B --> F[Module: SEO]
    D --> G[(MySQL Database)]
    E --> G
    F --> G
```

*Note: Add detailed component behavior directly in these docs over time.*
