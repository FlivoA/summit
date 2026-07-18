function handler(event) {
    var request = event.request;
    var host = request.headers.host ? request.headers.host.value : '';
    
    // 1. Append .html to clean URLs (like /events/dubai -> /events/dubai.html)
    if (!request.uri.includes('.')) {
        if (request.uri.endsWith('/')) {
            request.uri = request.uri + 'index.html';
        } else {
            request.uri = request.uri + '.html';
        }
    }
    
    // 2. Route summit.stage-x.space to the summit pages
    if (host === 'summit.stage-x.space') {
        // Don't mess with /events/ routes, let them pass through
        if (!request.uri.startsWith('/events/')) {
            if (request.uri === '/index.html') {
                request.uri = '/summit.html';
            } else if (!request.uri.startsWith('/summit')) {
                request.uri = '/summit' + request.uri;
            }
        }
    }
    
    return request;
}
