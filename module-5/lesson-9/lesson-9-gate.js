const accounts = [
    {
        id: 101,
        status: "active",
        balance: 900,
        dailyOutgoingLimit: 700,
        maxIncomingBalance: 1400
    },
    {
        id: 102,
        status: "active",
        balance: 300,
        dailyOutgoingLimit: 500,
        maxIncomingBalance: 1000
    },
    {
        id: 103,
        status: "active",
        balance: 650,
        dailyOutgoingLimit: 600,
        maxIncomingBalance: 1200
    }
];

const batchState = {
    processedTransferIds: [8001, 8002],

    outgoingByAccountId: new Map([
        [101, 150],
        [103, 100]
    ]),

    incomingByAccountId: new Map([
        [102, 150],
        [101, 100]
    ])
};

const requests = [
    {
        transferId: 8003,
        fromAccountId: 101,
        toAccountId: 102,
        amount: 200
    },
    {
        transferId: 8004,
        fromAccountId: 102,
        toAccountId: 103,
        amount: 250
    },
    {
        transferId: 8005,
        fromAccountId: 101,
        toAccountId: 103,
        amount: 100
    }
];

function processTransferBatch(accounts, batchState, requests) {
    if(!Array.isArray(accounts)) {
        return null
    }
    if(!Array.isArray(requests)) {
        return null
    }
    if(typeof batchState !== 'object' || batchState === null || Array.isArray(batchState)) {
        return null
    }
    const accountById = new Map()
    for(const acc of accounts) {
        if(acc === null || typeof acc !== 'object' || Array.isArray(acc)) {
            return null
        }
        if(!Number.isInteger(acc.id) || acc.id <= 0) {
            return null
        }
        if(!Number.isFinite(acc.balance) || acc.balance < 0) {
            return null
        }
        if(!Number.isFinite(acc.dailyOutgoingLimit) || acc.dailyOutgoingLimit < 0) {
            return null
        }
        if(!Number.isFinite(acc.maxIncomingBalance) || acc.maxIncomingBalance < 0) {
            return null
        }
        if(typeof acc.status !== 'string') {
            return null
        }
        accountById.set(acc.id, acc)
    }
    if(!Array.isArray(batchState.processedTransferIds)) {
        return null
    }
    if(!(batchState.outgoingByAccountId instanceof Map)) {
        return null
    }
    if(!(batchState.incomingByAccountId instanceof Map)) {
        return null
    }
    const workingProcessedTransferIds = new Set(batchState.processedTransferIds)
    const workingOutgoingByAccountId = new Map(batchState.outgoingByAccountId)
    const workingIncomingByAccountId = new Map(batchState.incomingByAccountId)
    const result = {
        acceptedTransferIds: [],
        rejectedTransferIds: [],
        accountSummaries: []
    }
    for(const req of requests) {
        if(req === null || typeof req !== 'object' || Array.isArray(req)) {
            result.rejectedTransferIds.push(req.transferId)
            continue
        }
        if(!Number.isInteger(req.transferId) || req.transferId <= 0) {
            result.rejectedTransferIds.push(req.transferId)
            continue
        }
        if(!Number.isInteger(req.fromAccountId) || req.fromAccountId <= 0) {
            result.rejectedTransferIds.push(req.transferId)
            continue
        }
        if(!Number.isInteger(req.toAccountId) || req.toAccountId <= 0) {
            result.rejectedTransferIds.push(req.transferId)
            continue
        }
        if(!Number.isFinite(req.amount) || req.amount <= 0) {
            result.rejectedTransferIds.push(req.transferId)
            continue
        }
        if(workingProcessedTransferIds.has(req.transferId)) {
            result.rejectedTransferIds.push(req.transferId)
            continue
        }
        if(req.toAccountId === req.fromAccountId) {
            result.rejectedTransferIds.push(req.transferId)
            continue
        }
        const toAccount = accountById.get(req.toAccountId)
        const fromAccount = accountById.get(req.fromAccountId)
        if(!toAccount || !fromAccount) {
            result.rejectedTransferIds.push(req.transferId)
            continue
        }
        if(toAccount.status !== 'active' || fromAccount.status !== 'active') {
            result.rejectedTransferIds.push(req.transferId)
            continue
        }
        const batchStatusFromAccount = workingOutgoingByAccountId.get(fromAccount.id) ?? 0
        const batchStatusToAccount = workingIncomingByAccountId.get(toAccount.id) ?? 0
        const currentOutgoing = batchStatusFromAccount + req.amount
        const currentIncoming = batchStatusToAccount + req.amount
        const candidateIncomingBalance = currentIncoming + toAccount.balance - (workingOutgoingByAccountId.get(toAccount.id) ?? 0)
        const candidateOutgoingBalance = fromAccount.balance - currentOutgoing + (workingIncomingByAccountId.get(fromAccount.id) ?? 0)
        if(candidateIncomingBalance > toAccount.maxIncomingBalance) {
            result.rejectedTransferIds.push(req.transferId)
            continue
        }
        if(currentOutgoing > fromAccount.dailyOutgoingLimit) {
            result.rejectedTransferIds.push(req.transferId)
            continue
        }
        if(candidateOutgoingBalance < 0) {
            result.rejectedTransferIds.push(req.transferId)
            continue
        }
        workingOutgoingByAccountId.set(fromAccount.id, currentOutgoing)
        workingIncomingByAccountId.set(toAccount.id, currentIncoming)
        workingProcessedTransferIds.add(req.transferId)
        result.acceptedTransferIds.push(req.transferId)
        result.accountSummaries.push({
            accountId: toAccount.id,
            addedOutgoing: 0,
            addedIncoming:  req.amount,
            finalProjectedBalance: candidateIncomingBalance
        })
        result.accountSummaries.push({
            accountId: fromAccount.id,
            addedOutgoing: req.amount,
            addedIncoming: 0,
            finalProjectedBalance: candidateOutgoingBalance
        })
    }
    batchState.processedTransferIds = Array.from(workingProcessedTransferIds)
    batchState.outgoingByAccountId = new Map(workingOutgoingByAccountId)
    batchState.incomingByAccountId = new Map(workingIncomingByAccountId)
    return result
}