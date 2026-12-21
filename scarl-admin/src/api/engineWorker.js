// Runs the admin's engine computations (summary, combat power simulation) off the main thread.
import { simulate, summary } from 'scarl-engine'

const methods = {simulate, summary}

self.onmessage = ({data: {id, method, args}}) => {
    try {
        self.postMessage({id, result: methods[method](...args)})
    } catch (error) {
        self.postMessage({id, error: String(error)})
    }
}
