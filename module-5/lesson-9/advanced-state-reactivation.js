/*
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
        balance: 600,
        dailyOutgoingLimit: 500,
        maxIncomingBalance: 1100
    },
    {
        id: 103,
        status: "active",
        balance: 400,
        dailyOutgoingLimit: 300,
        maxIncomingBalance: 800
    }
];

const outgoing = new Map([
    [101, 150],
    [102, 200]
]);

const incoming = new Map([
    [101, 100],
    [102, 50],
    [103, 200]
]);

const request = {
    id: 8003,
    fromAccountId: 101,
    toAccountId: 102,
    amount: 250
};
*/
function getCurrentBalance(account, outgoing, incoming) {
    const totalOutgoing = outgoing.get(account.id) ?? 0
    const totalIncoming = incoming.get(account.id) ?? 0
    const currentBalance = (account.balance ?? 0) + totalIncoming - totalOutgoing
    return currentBalance
}

/*
const account = {
    id: 101,
    balance: 900,
    dailyOutgoingLimit: 700
};

const outgoing = new Map([
    [101, 400],
    [102, 150]
]);

const request = {
    fromAccountId: 101,
    toAccountId: 102,
    amount: 350
};

function canTransferByDailyLimit(account, outgoing, request) {
    const outgoingBalance = outgoing.get(account.id)
    const requestOutgoing = request.amount
    const totalOutgoing = outgoingBalance + requestOutgoing
    return totalOutgoing <= account.dailyOutgoingLimit
}
*/
/*
const account = {
    id: 103,
    balance: 800,
    dailyOutgoingLimit: 600
};

const outgoing = new Map([
    [101, 400],
    [102, 150]
]);

const request = {
    fromAccountId: 103,
    toAccountId: 101,
    amount: 200
};

function canTransferByDailyLimit(account, outgoing, request) {
    const outgoingBalance = outgoing.get(account.id) ?? 0;
    const requestOutgoing = request.amount
    const totalOutgoing = outgoingBalance + requestOutgoing
    return totalOutgoing <= account.dailyOutgoingLimit
}
*/
/*
const account = {
    id: 102,
    status: "active",
    balance: 800,
    dailyOutgoingLimit: 600,
    maxIncomingBalance: 1200
};

const outgoing = new Map([
    [102, 150]
]);

const incoming = new Map([
    [102, 300]
]);

const request = {
    id: "TR-003",
    fromAccountId: 101,
    toAccountId: 102,
    amount: 300
};

function canReceiveTransfer(account, outgoing, incoming, request) {
    const currentBalance = getCurrentBalance(account, outgoing, incoming)
    const projectedBalance = currentBalance + request.amount
    return projectedBalance <= account.maxIncomingBalance 
}
*/
/*
const processedTransferIds = new Set([
    "TR-001",
    "TR-002",
    "TR-005"
]);

const request = {
    id: "TR-002",
    fromAccountId: 101,
    toAccountId: 102,
    amount: 300
};

function isDuplicateTransfer(processedTransferIds, request) {
    return processedTransferIds.has(request.id)
}
*/
/*
const outgoing = new Map([
    [101, 250],
    [102, 100]
]);

const incoming = new Map([
    [102, 200]
]);

const processedTransferIds = new Set([
    "TR-001",
    "TR-002"
]);

const request = {
    id: "TR-003",
    fromAccountId: 101,
    toAccountId: 103,
    amount: 300
};

function applyTransfer(outgoing, incoming, processedTransferIds, request) {
    if(isDuplicateTransfer(processedTransferIds, request)) {
        return null
    }
    if(!outgoing.has(request.fromAccountId)) {
        outgoing.set(request.fromAccountId, 0)
    }
    if(!incoming.has(request.toAccountId)) {
        incoming.set(request.toAccountId, 0)
    }
    const projectedOutgoing = outgoing.get(request.fromAccountId) + request.amount;
    const projectedIncoming = incoming.get(request.toAccountId) + request.account;
    outgoing.set(request.fromAccountId, projectedOutgoing)
    incoming.set(request.toAccountId, projectedIncoming)
    processedTransferIds.add(request.id)
}
*/
const accounts = [
    {
        id: 101,
        status: "active",
        balance: 900,
        dailyOutgoingLimit: 700,
        maxIncomingBalance: 1500
    },
    {
        id: 102,
        status: "active",
        balance: 500,
        dailyOutgoingLimit: 500,
        maxIncomingBalance: 1200
    },
    {
        id: 103,
        status: "blocked",
        balance: 300,
        dailyOutgoingLimit: 400,
        maxIncomingBalance: 1000
    }
];

const outgoing = new Map([
    [101, 200]
]);

const incoming = new Map([
    [102, 100]
]);

const processedTransferIds = new Set(["TR-001"]);

const requests = [
    {
        id: "TR-002",
        fromAccountId: 101,
        toAccountId: 102,
        amount: 300
    },
    {
        id: "TR-003",
        fromAccountId: 101,
        toAccountId: 102,
        amount: 250
    },
    {
        id: "TR-004",
        fromAccountId: 102,
        toAccountId: 103,
        amount: 150
    },
    {
        id: "TR-002",
        fromAccountId: 101,
        toAccountId: 102,
        amount: 100
    }
];

getCurrentBalance(account, outgoing, incoming)

canTransferByDailyLimit(account, outgoing, request)

canReceiveTransfer(account, outgoing, incoming, request)

isDuplicateTransfer(processedTransferIds, request)

applyTransfer(outgoing, incoming, processedTransferIds, request)

function processTransfers(
    accounts,
    outgoing,
    incoming,
    processedTransferIds,
    requests
) {
    const workingOutgoing = new Map(outgoing)
    const workingIncoming = new Map(incoming)
    const workingProcessedTransferIds = new Set(processedTransferIds)
    const toAccount = accounts.find(acc => acc.id === request.toAccountId)
    const fromAccount = accounts.find(acc => acc.id === request.fromAccountId)
    const workingIncomingCost = toAccount.balance + request.amount
    const workingOutgoingCost = fromAccount.balance - request.amount
    toAccount.balance === workingIncomingCost
    fromAccount.balance === workingOutgoingCost
    workingIncoming.set(toAccount.id, request.amount)
    workingOutgoing.set(fromAccount.id, request.amount)
}