# p2p-sharing
share b/w your local devices at great speed

## Run the server to receive files at high speed

Install node js from https://nodejs.org/en/download


### Automatic:
```
curl https://raw.githubusercontent.com/prathamguptacode/p2p-sharing/refs/heads/main/script.sh | bash
```

### Manual:
```
git clone https://github.com/prathamguptacode/p2p-sharing
cd p2p-sharing/
cd server/
npm i 
npm run build
npm run start
```

### Restart Server:
If you run the above scripts you will have a running server. To close the server press ctrl + c and to restart the server type **npm run start**.

### File location:
All Files shared with your device will be available in server/shared.


## To upload files at high speed
Go to https://prathamguptacode.github.io/p2p-sharing/ and ping the server url
