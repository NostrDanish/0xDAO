export function shortenIdentifier(value, edge = 4) {
  if (typeof value !== "string" || value.length <= edge * 2 + 1) return value ?? "";
  return value.slice(0, edge) + "…" + value.slice(-edge);
}

export function filterDaos(daos, filter = "all", query = "") {
  const needle = query.trim().toLocaleLowerCase();
  return daos.filter((dao) => {
    const matchesFilter = filter === "mine" ? Boolean(dao.mine)
      : filter === "lp" ? Boolean(dao.lpHolder)
      : true;
    const searchable = [dao.name, dao.address, dao.symbol, dao.chain]
      .filter(Boolean).join(" ").toLocaleLowerCase();
    return matchesFilter && (!needle || searchable.includes(needle));
  });
}

export function classifyWalletProof(wallet) {
  return wallet?.address && wallet?.chain && wallet?.proofVerified === true
    ? "verified"
    : "unverified";
}
