/**
 * Seo's local archive. No account, passwords, or remote service are required.
 * IndexedDB stores full scrapbook images without localStorage's small size limit.
 * Replace archiveRequest with a backend adapter if cloud sync is added later.
 */
const DATABASE = "seo-diary";
const STORE = "artworks";
let connection;

function openArchive() {
  if (!connection) {
    connection = new Promise((resolve, reject) => {
      const request = indexedDB.open(DATABASE, 1);
      request.onupgradeneeded = () => {
        request.result.createObjectStore(STORE, { keyPath: "id" });
      };
      request.onsuccess = () => resolve(request.result);
      request.onerror = () =>
        reject(new Error("Your browser could not open the archive."));
    }).catch((error) => {
      connection = undefined;
      throw error;
    });
  }
  return connection;
}

async function transaction(mode, run) {
  const database = await openArchive();
  return new Promise((resolve, reject) => {
    const tx = database.transaction(STORE, mode);
    let result;
    tx.oncomplete = () => resolve(result);
    tx.onerror = () =>
      reject(
        new Error(
          "The artwork could not be saved. Check available browser storage.",
        ),
      );
    tx.onabort = () =>
      reject(
        new Error("The archive update was interrupted. Please try again."),
      );
    run(tx.objectStore(STORE), (value) => {
      result = value;
    });
  });
}

async function readWorks() {
  return transaction("readonly", (store, done) => {
    const request = store.getAll();
    request.onsuccess = () =>
      done(
        request.result.sort((a, b) => b.createdAt.localeCompare(a.createdAt)),
      );
  });
}

/** Maintains the original interface's archive contract, entirely on this device. */
export async function archiveRequest(payload, _page = 1, signal) {
  signal?.throwIfAborted();
  if (!payload) {
    const artefacts = await readWorks();
    signal?.throwIfAborted();
    return { signedIn: true, artefacts, total: artefacts.length, next: null };
  }

  if (payload.intent === "save") {
    const { intent, ...memory } = payload;
    const artefact = {
      ...memory,
      id: crypto.randomUUID(),
      createdAt: new Date().toISOString(),
      retired: payload.retired === true,
    };
    await transaction("readwrite", (store, done) => {
      store.put(artefact);
      done({ artefact });
    });
    return { artefact };
  }

  if (payload.intent === "restore" || payload.intent === "retire") {
    return transaction("readwrite", (store, done) => {
      const request = store.get(String(payload.id));
      request.onsuccess = () => {
        if (request.result) {
          store.put({
            ...request.result,
            retired: payload.intent === "retire",
          });
        }
        done({ ok: true });
      };
    });
  }

  if (payload.intent === "remove") {
    return transaction("readwrite", (store, done) => {
      store.delete(String(payload.id));
      done({ ok: true });
    });
  }

  throw new Error("This archive action is not supported.");
}

/** Download a portable backup of saved works, including scrapbook pictures. */
export async function exportArchive() {
  const artefacts = await readWorks();
  const data = {
    app: "Seo",
    version: 1,
    exportedAt: new Date().toISOString(),
    artefacts,
  };
  const blob = new Blob([JSON.stringify(data, null, 2)], {
    type: "application/json",
  });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = `seo-diary-${new Date().toISOString().slice(0, 10)}.json`;
  link.click();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}
