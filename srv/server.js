const cds = require('@sap/cds')

cds.on('served', () => {
    for (const srv of cds.services) {
        srv.on('error', (err, req, res, next) => {
            // const msg = (err.message || '' ).toLowerCase()
            // console.log(`${msg}`)
            if (isTimeoutError(err)) {
                err.statusCode = 599
                err.message = 'Database request timed out, please try again later.'
                req.http.res.status(599).json({
                    error: {
                        message: err.message,
                        code: "599"
                    }
                })
                return true
            }
         
        })
    }
})

function isTimeoutError(err) {
    const msg = (err.message || '').toLowerCase()
    return msg.includes('resourcerequest timed out')
        || msg.includes('timed out')
        || msg.includes('connection timeout')
}