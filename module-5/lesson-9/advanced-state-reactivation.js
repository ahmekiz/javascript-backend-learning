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

function getCurrentBalance(account, outgoing, incoming) {
    const totalOutgoing = outgoing.get(account.id) ?? 0
    const totalIncoming = incoming.get(account.id) ?? 0
    const currentBalance = (account.balance ?? 0) + totalIncoming - totalOutgoing
    return currentBalance
}
*/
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
    if(typeof account !== 'object' || Array.isArray(account) || account === null) {
        return null
    }
    if(typeof outgoing !== 'object' || Array.isArray(outgoing) || outgoing === null) {
        return null
    }
    if(typeof request !== 'object' || Array.isArray(request) || request === null) {
        return null
    }
    const requestFromAccountId = request.get(fromAccountId)
    const requestToAccountId = request.get(toAccountId)
    const outgoingAccountBalance = 
    const totalOutgoing = outgoing.get(account.id)
}