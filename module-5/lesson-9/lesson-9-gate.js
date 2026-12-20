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
    const requestById = new Map()
    for(const acc of accounts) {
        if(acc === null || typeof acc !== 'object' || Array.isArray(acc)) {
            return null
        }
        if(!Number.isInteger(acc.id) || acc.id <= 0) {
            return null
        }
        if(!Number.isInteger(acc.balance) || acc.balance < 0) {
            return null
        }
        if(!Number.isInteger(acc.dailyOutgoingLimit) || acc.dailyOutgoingLimit <= 0) {
            return null
        }
        if(!Number.isInteger(acc.maxIncomingBalance) || acc.maxIncomingBalance <= 0) {
            return null
        }
        accountById.set(acc.id, acc)
    }
    for(const req of requests) {
        if(req === null || typeof req !== 'object' || Array.isArray(req)) {
            return null
        }
        if(!Number.isInteger(req.transferId) || req.transferId <= 0) {
            return null
        }
        if(!Number.isInteger(req.fromAccountId) || req.fromAccountId <= 0) {
            return null
        }
        if(!Number.isInteger(req.toAccountId) || req.toAccountId <= 0) {
            return null
        }
        if(!Number.isInteger(req.amount) || req.amount <= 0) {
            return null
        }
        requestById.set(req.id, req)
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
    const workingProcessedTransferIds = [...batchState.processedTransferIds]
    const workingOutgoingByAccountId = new Map(batchState.outgoingByAccountId)
    const workingIncomingByAccountId = new Map(batchState.incomingByAccountId)
    const result = {
        acceptedTransferIds: [],
        rejectedTransferIds: [],
        accountSummaries: []
    }
    
}