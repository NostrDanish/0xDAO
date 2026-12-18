import test from "node:test";
import assert from "node:assert/strict";
import { shortenIdentifier, filterDaos, classifyWalletProof } from "../src/domain.js";

test("shortenIdentifier preserves short identifiers", () => {
  assert.equal(shortenIdentifier("abc123"), "abc123");
});

test("shortenIdentifier shortens long identifiers without losing their ends", () => {
  assert.equal(shortenIdentifier("0x1234567890abcdef", 4), "0x12…cdef");
});

test("filterDaos returns all DAOs for the all filter", () => {
  const daos = [{ name: "Alpha", mine: true }, { name: "Beta", mine: false }];
  assert.deepEqual(filterDaos(daos, "all", ""), daos);
});

test("filterDaos filters the user's DAOs", () => {
  const daos = [{ name: "Alpha", mine: true }, { name: "Beta", mine: false }];
  assert.deepEqual(filterDaos(daos, "mine", ""), [daos[0]]);
});

test("filterDaos searches name, address and token symbol case-insensitively", () => {
  const daos = [
    { name: "Alpha DAO", address: "0xAAA", symbol: "ALP", mine: true },
    { name: "Beta DAO", address: "0xBBB", symbol: "BET", mine: false }
  ];
  assert.deepEqual(filterDaos(daos, "all", "0xbbb"), [daos[1]]);
  assert.deepEqual(filterDaos(daos, "all", "alp"), [daos[0]]);
});

test("wallet proof classification never treats an address alone as verified", () => {
  assert.equal(classifyWalletProof({ address: "0xabc" }), "unverified");
  assert.equal(classifyWalletProof({ address: "0xabc", proofVerified: true, chain: "eip155:1" }), "verified");
  assert.equal(classifyWalletProof({ address: "0xabc", proofVerified: true, chain: "" }), "unverified");
});
