/**
 * Módulo xAPI + Ponte H5P (Client-Side / GitHub Pages / LMS)
 * Padrão Experience API (xAPI 1.0.3) com persistência em LocalStorage
 * e encaminhamento opcional para LRS externo ou H5P.externalDispatcher.
 */

const STORAGE_KEY_XAPI = "preenem_mt_qui_s3_xapi_logs";

const VERBS = {
  initialized: { id: "http://adlnet.gov/expapi/verbs/initialized", display: { "pt-BR": "iniciou" } },
  experienced: { id: "http://adlnet.gov/expapi/verbs/experienced", display: { "pt-BR": "acessou" } },
  interacted:  { id: "http://adlnet.gov/expapi/verbs/interacted",  display: { "pt-BR": "interagiu com" } },
  answered:    { id: "http://adlnet.gov/expapi/verbs/answered",    display: { "pt-BR": "respondeu" } },
  completed:   { id: "http://adlnet.gov/expapi/verbs/completed",   display: { "pt-BR": "concluiu" } }
};

export class XapiH5pTracker {
  constructor({ activityId, activityName, lrsEndpoint = null, lrsAuth = null } = {}) {
    this.activityId = activityId;
    this.activityName = activityName;
    this.lrsEndpoint = lrsEndpoint;
    this.lrsAuth = lrsAuth;
    this.actor = {
      name: "Estudante Pré-Enem MT",
      mbox: "mailto:estudante@edu.mt.gov.br"
    };
    this.statements = this.#loadLogs();
    this.#bindNativeH5pBridge();
  }

  setActor(name, email) {
    this.actor = {
      name: name?.trim() || "Estudante Pré-Enem MT",
      mbox: `mailto:${email?.trim() || "estudante@edu.mt.gov.br"}`
    };
  }

  track(verbKey, objectSuffix, objectName, result = null, extensions = {}) {
    const verb = VERBS[verbKey] || VERBS.interacted;
    const statement = {
      id: crypto?.randomUUID ? crypto.randomUUID() : `stmt-${Date.now()}-${Math.random().toString(16).slice(2)}`,
      timestamp: new Date().toISOString(),
      actor: { ...this.actor, objectType: "Agent" },
      verb,
      object: {
        id: `${this.activityId}/${objectSuffix}`,
        objectType: "Activity",
        definition: {
          name: { "pt-BR": objectName },
          extensions
        }
      }
    };

    if (result) {
      statement.result = result;
    }

    this.statements.push(statement);
    this.#saveLogs();
    this.#dispatchToLrs(statement);
    return statement;
  }

  getStatements() {
    return [...this.statements];
  }

  clearLogs() {
    this.statements = [];
    localStorage.removeItem(STORAGE_KEY_XAPI);
  }

  exportJsonFile() {
    const blob = new Blob([JSON.stringify(this.statements, null, 2)], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = `xapi-semana3-eletroquimica-${Date.now()}.json`;
    link.click();
    URL.revokeObjectURL(url);
  }

  #bindNativeH5pBridge() {
    // Integração automática caso o objeto seja incorporado em Moodle/WordPress com H5P nativo
    if (window.H5P && window.H5P.externalDispatcher) {
      window.H5P.externalDispatcher.on("xAPI", (event) => {
        if (event?.data?.statement) {
          this.statements.push(event.data.statement);
          this.#saveLogs();
        }
      });
    }
  }

  async #dispatchToLrs(statement) {
    if (!this.lrsEndpoint || !this.lrsAuth) return;
    try {
      await fetch(`${this.lrsEndpoint}/statements`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "X-Experience-API-Version": "1.0.3",
          "Authorization": this.lrsAuth
        },
        body: JSON.stringify(statement)
      });
    } catch (err) {
      console.warn("LRS indisponível no momento; statement mantido em LocalStorage.", err);
    }
  }

  #loadLogs() {
    try {
      return JSON.parse(localStorage.getItem(STORAGE_KEY_XAPI) || "[]");
    } catch {
      return [];
    }
  }

  #saveLogs() {
    localStorage.setItem(STORAGE_KEY_XAPI, JSON.stringify(this.statements));
  }
}