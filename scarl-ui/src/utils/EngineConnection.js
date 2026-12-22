/* eslint no-console: 0 */

// Same interface the WebSocket client had, backed by the engine running in a Web Worker.
export default ({onOpen, onMessage, onClose}) => {
    const worker = new Worker(new URL('../engine/worker.js', import.meta.url), {type: 'module'})
    let closed = false

    // Tab may be closed or suspended while hidden.
    const saveWhenHidden = () => {
        if (document.visibilityState === 'hidden') {
            worker.postMessage({type: 'save'})
        }
    }
    document.addEventListener('visibilitychange', saveWhenHidden)

    const finish = () => {
        if (! closed) {
            closed = true
            document.removeEventListener('visibilitychange', saveWhenHidden)
            worker.terminate()
            console.log('Connection closed')
            onClose()
        }
    }

    worker.onmessage = ({data}) => {
        switch (data.type) {
            case 'open': {
                console.log('Connection open')
                onOpen()
                break
            }
            case 'messages': {
                onMessage(JSON.parse(data.json))
                break
            }
            case 'closed': {
                finish()
                break
            }
            case 'error': {
                console.error(`Engine error: ${data.message}`)
                finish()
                break
            }
        }
    }
    worker.onerror = event => {
        console.error('Engine error', event)
        finish()
    }

    worker.postMessage({
        type: 'init',
        dataUrl: new URL('data/data.json', document.baseURI).href,
        simulationsUrl: new URL('data/simulations.json', document.baseURI).href,
    })

    return {
        send: data => worker.postMessage({type: 'send', message: data}),
        close: () => worker.postMessage({type: 'close'}),
    }
}
