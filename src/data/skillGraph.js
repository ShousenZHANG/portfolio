/**
 * Skill-graph geometry, one graph per locale: each page follows its own CV,
 * and only the English CV carries the Microsoft 365 agent work. Copy
 * ({ label, used }) and category names live in each locale dictionary under
 * skills.nodes / skills.cats, keyed by the ids below.
 *
 * Pure data with no imports, so test/i18n/skill-graph.test.mjs can load it in
 * Node and prove, for every locale: each node has copy, each edge endpoint
 * exists, and no label collides with another label or node or runs off the
 * viewBox (the outer <svg> clips).
 *
 * Coordinates are viewBox units (100 x 76). r is the node's visual radius.
 * Category colours share one saturation band (C≈0.12-0.14) so the five
 * clusters read as siblings — distinct hues, no shouting.
 */

const PINK = "oklch(0.72 0.14 320)";
const GREEN = "oklch(0.76 0.13 155)";
const BLUE = "oklch(0.74 0.12 240)";

const en = {
    // The Microsoft 365 cluster leads, top-right, beside the Python agent
    // cluster top-left: the English CV's two tracks, side by side.
    cats: {
        ms: BLUE,
        agent: "var(--sig)",
        retrieval: "var(--sig-2)",
        eng: GREEN,
        infra: PINK,
    },
    nodes: [
        // Microsoft 365 (top-right)
        { id: "copilotstudio", cat: "ms", x: 74, y: 10, r: 7.5 },
        { id: "m365copilot", cat: "ms", x: 90, y: 19, r: 5.5 },
        { id: "pautomate", cat: "ms", x: 62, y: 24, r: 6 },
        { id: "dataverse", cat: "ms", x: 79, y: 29, r: 6 },
        { id: "powerapps", cat: "ms", x: 92, y: 37, r: 5 },

        // Agents & LLMs (top-left)
        { id: "langchain", cat: "agent", x: 37, y: 9, r: 7.5 },
        { id: "langgraph", cat: "agent", x: 17, y: 16, r: 6.5 },
        { id: "rag", cat: "agent", x: 50, y: 18, r: 6 },
        { id: "tools", cat: "agent", x: 37, y: 27, r: 5.5 },
        { id: "prompt", cat: "agent", x: 9, y: 32, r: 5.5 },
        { id: "nl2sql", cat: "agent", x: 23, y: 38, r: 6 },

        // Retrieval & data (lower-left)
        { id: "embedding", cat: "retrieval", x: 46, y: 41, r: 5.5 },
        { id: "milvus", cat: "retrieval", x: 34, y: 52, r: 6 },
        { id: "es", cat: "retrieval", x: 13, y: 53, r: 5.5 },
        { id: "mysql", cat: "retrieval", x: 23, y: 66, r: 5.5 },
        { id: "mongodb", cat: "retrieval", x: 47, y: 65, r: 5.5 },

        // Python & Java (lower-right)
        { id: "python", cat: "eng", x: 64, y: 44, r: 6 },
        { id: "java", cat: "eng", x: 80, y: 48, r: 6 },
        { id: "springboot", cat: "eng", x: 91, y: 57, r: 5.5 },

        // Infrastructure (bottom-right)
        { id: "redis", cat: "infra", x: 62, y: 59, r: 5.5 },
        { id: "rabbitmq", cat: "infra", x: 76, y: 65, r: 5 },
        { id: "docker", cat: "infra", x: 90, y: 69, r: 5 },
    ],
    edges: [
        // Microsoft 365 — Copilot Studio is the hub of both agent jobs
        ["copilotstudio", "pautomate"], ["copilotstudio", "dataverse"], ["copilotstudio", "m365copilot"],
        ["copilotstudio", "powerapps"], ["pautomate", "dataverse"], ["powerapps", "dataverse"],
        ["pautomate", "m365copilot"],
        // Where the two tracks meet: grounded answers and tool calls
        ["copilotstudio", "rag"], ["copilotstudio", "tools"],
        // Agent cluster
        ["langchain", "langgraph"], ["langchain", "rag"], ["langchain", "tools"], ["langchain", "prompt"],
        ["langgraph", "nl2sql"], ["langgraph", "tools"], ["nl2sql", "prompt"], ["rag", "tools"],
        // Retrieval — the three-way hybrid recall, plus memory
        ["rag", "embedding"], ["embedding", "milvus"], ["rag", "milvus"],
        ["nl2sql", "milvus"], ["nl2sql", "es"], ["nl2sql", "mysql"], ["milvus", "es"],
        ["langchain", "mongodb"], ["mongodb", "milvus"],
        // Engineering and infrastructure
        ["langchain", "python"], ["tools", "python"], ["python", "java"], ["java", "springboot"],
        ["springboot", "redis"], ["springboot", "rabbitmq"], ["docker", "python"], ["docker", "springboot"],
    ],
};

const zh = {
    // Agents and retrieval on the left (the signature cluster leads, top-left,
    // where a left-to-right reader lands first); the Python and Java
    // engineering the rest of the CV is about fills the right.
    cats: {
        agent: "var(--sig)",
        retrieval: "var(--sig-2)",
        eng: GREEN,
        mw: BLUE,
        ops: PINK,
    },
    nodes: [
        // Agent & LLM (top-left — the signature cluster)
        { id: "langchain", cat: "agent", x: 37, y: 9, r: 7.5 },
        { id: "langgraph", cat: "agent", x: 17, y: 16, r: 6.5 },
        { id: "rag", cat: "agent", x: 53, y: 20, r: 6 },
        { id: "tools", cat: "agent", x: 37, y: 27, r: 5.5 },
        { id: "prompt", cat: "agent", x: 9, y: 32, r: 5.5 },
        { id: "nl2sql", cat: "agent", x: 23, y: 38, r: 6 },

        // Retrieval & data (lower-left)
        { id: "embedding", cat: "retrieval", x: 46, y: 41, r: 5.5 },
        { id: "milvus", cat: "retrieval", x: 34, y: 52, r: 6 },
        { id: "es", cat: "retrieval", x: 13, y: 53, r: 5.5 },
        { id: "mysql", cat: "retrieval", x: 23, y: 66, r: 5.5 },
        { id: "mongodb", cat: "retrieval", x: 47, y: 65, r: 5.5 },

        // Python & Java (top-right)
        { id: "java", cat: "eng", x: 72, y: 9, r: 6.5 },
        { id: "springboot", cat: "eng", x: 87, y: 19, r: 6 },
        { id: "python", cat: "eng", x: 68, y: 27, r: 6 },
        { id: "mybatis", cat: "eng", x: 89, y: 34, r: 5 },
        { id: "oracle", cat: "eng", x: 76, y: 43, r: 5 },

        // Middleware (lower-centre-right)
        { id: "redis", cat: "mw", x: 61, y: 52, r: 6 },
        { id: "rabbitmq", cat: "mw", x: 62, y: 67, r: 5.5 },
        { id: "minio", cat: "mw", x: 77, y: 60, r: 5 },

        // Deployment (bottom-right)
        { id: "docker", cat: "ops", x: 90, y: 52, r: 5.5 },
        { id: "linux", cat: "ops", x: 89, y: 68, r: 5 },
    ],
    edges: [
        // Agent cluster — LangChain is the hub of the ticket assistant,
        // LangGraph of the NL2SQL workflow
        ["langchain", "langgraph"], ["langchain", "rag"], ["langchain", "tools"], ["langchain", "prompt"],
        ["langgraph", "nl2sql"], ["langgraph", "tools"], ["nl2sql", "prompt"], ["rag", "tools"],
        // Retrieval — the three-way hybrid recall, plus memory
        ["rag", "embedding"], ["embedding", "milvus"], ["rag", "milvus"],
        ["nl2sql", "milvus"], ["nl2sql", "es"], ["nl2sql", "mysql"], ["milvus", "es"],
        ["langchain", "mongodb"], ["mongodb", "milvus"],
        // Engineering
        ["java", "springboot"], ["python", "java"],
        ["springboot", "mybatis"], ["mybatis", "oracle"], ["mybatis", "mysql"],
        // Middleware and deployment
        ["springboot", "redis"], ["springboot", "rabbitmq"], ["redis", "oracle"], ["springboot", "minio"],
        ["docker", "linux"], ["docker", "python"], ["minio", "docker"],
        // Where the two halves meet: the agents and their tools are Python
        ["tools", "python"], ["langchain", "python"],
    ],
};

export const SKILL_GRAPHS = { en, zh };

export const VIEWBOX = { w: 100, h: 76 };
