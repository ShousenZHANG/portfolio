/**
 * Project showcase data — structure only: ids and tech-brand tags. All copy
 * (title, meta line, description, before → after shift, outcomes, and every
 * node in the diagram) lives in the dictionary, index-aligned with the
 * locale's list below.
 * Descriptions use plain text — {highlighted} phrases are wrapped at render.
 *
 * The two pages show different project lists, because they follow different
 * CVs: the English page leads with the Microsoft 365 agent work at Corrs and
 * Stepping Stone House and carries the two LangChain builds as unattributed
 * projects; the Chinese page has the LangChain builds under Corrs. None has a
 * public UI to capture, so each is drawn as its execution path
 * (ProjectDiagram) rather than shown as a screenshot carousel.
 */
import { dict, isZh } from "../i18n/index.js";

const TECH = {
  "knowledge-agent": ["Copilot Studio", "Dataverse", "Agent Skills", "SharePoint", "ServiceNow"],
  "nonprofit-agents": ["Copilot Studio", "MCP", "Power Automate", "Microsoft Graph", "Python"],
  "ticket-agent": ["LangChain", "RAG", "Milvus", "MongoDB", "Prompt Eng."],
  "nl2sql-agent": ["LangGraph", "NL2SQL", "Milvus", "Elasticsearch", "MySQL"],
  "bank-platform": ["Java", "Spring Boot", "MyBatis", "Oracle", "Redis", "MinIO", "Docker"],
};

const ORDER = isZh
  ? ["ticket-agent", "nl2sql-agent", "bank-platform"]
  : ["knowledge-agent", "nonprofit-agents", "ticket-agent", "nl2sql-agent", "bank-platform"];

export const projects = ORDER.map((id, i) => {
  const copy = dict.showcase.projects[i];
  return {
    id,
    // Alternating sides give the diagram-led rows an editorial rhythm.
    desktopReverse: i % 2 === 1,
    tech: TECH[id],
    title: copy.title,
    meta: copy.meta,
    lead: copy.lead,
    diagram: copy.diagram,
    description: copy.description,
    outcomes: copy.outcomes,
  };
});
