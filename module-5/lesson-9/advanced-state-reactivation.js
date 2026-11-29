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

const request = {
    transferId: 8003,
    fromAccountId: 101,
    toAccountId: 102,
    amount: 200
};