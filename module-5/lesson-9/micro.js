const outgoing = new Map([[101, 200]])
const incoming = new Map([[102, 100]])
const processedTransferIds = new Set(["TR-001"])

const workingOutgoing = new Map(outgoing)
const workingIncoming = new Map(incoming)
const workingProcessedTransferIds = new Set(processedTransferIds)

const request = {
    id: "TR-002",
    fromAccountId: 101,
    toAccountId: 102,
    amount: 50
}

const nextOutgoing = (workingOutgoing.get(request.fromAccountId) ?? 0) + request.amount
workingOutgoing.set(request.fromAccountId, nextOutgoing)
const nextIncomig = (workingIncoming.get(request.toAccountId) ?? 0) + request.amount
workingIncoming.set(request.toAccountId, nextIncomig)
workingProcessedTransferIds.add(request.id)