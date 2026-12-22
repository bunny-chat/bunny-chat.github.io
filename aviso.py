"""Pede ao /bunny aberto no navegador do aparelho virtual que mostre uma notificacao, como a de um amigo."""
import json, sys, time, urllib.request
import websocket

abas = []
for _ in range(6):
    try:
        abas = json.load(urllib.request.urlopen('http://127.0.0.1:9222/json', timeout=5))
        a = [x for x in abas if 'bunny-chat' in x.get('url', '')]
        if a:
            break
    except Exception as e:
        print('espera', e)
    time.sleep(2)
print([x.get('url') for x in abas])
w = websocket.create_connection(a[0]['webSocketDebuggerUrl'], timeout=30, suppress_origin=True)


def roda(js):
    w.send(json.dumps({'id': 1, 'method': 'Runtime.evaluate', 'params': {'expression': js, 'awaitPromise': True, 'returnByValue': True, 'userGesture': True}}))
    while True:
        r = json.loads(w.recv())
        if r.get('id') == 1:
            return r.get('result')


print(roda("JSON.stringify([document.referrer,matchMedia('(display-mode:standalone)').matches,Notification.permission,navigator.userAgent])"))
print('permissao:', roda("Notification.requestPermission()"))
tag, corpo, espera = sys.argv[1], sys.argv[2], int(sys.argv[3])
print(roda("""navigator.serviceWorker.ready.then(r=>{setTimeout(()=>r.showNotification('Vitor',{body:%s,icon:'cromo-192.png',badge:'selo.png',tag:%s,data:{conversa:'x'}}),%d);return 'ok'})""" % (json.dumps(corpo), json.dumps(tag), espera)))
