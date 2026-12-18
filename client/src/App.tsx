import './App.css'
import { Toaster, toast } from 'sonner'
import React, { useEffect, useState } from 'react';
import axios from 'axios';

function App() {

  const [server, setServer] = useState("http://")

  function handlePing() {
    if (server === "") {
      return toast.error("Server endpoint not found")
    }
    const req = axios.get(server, { timeout: 10 * 1000, baseURL: '' })
    toast.promise(req, {
      loading: 'Connecting...',
      success: () => {
        return `Sucessfull ping`;
      },
      error: 'Error',
    });
  }

  const [uploadPercentage, setUploadPercentage] = useState({ percent: "0%", rate: 0, display: false });

  const onSubmit = (e: React.ChangeEvent<HTMLInputElement, HTMLInputElement>) => {
    e.preventDefault();
    const files = e.target.files;
    if (files === null) return toast.error("File not found")
    const formData = new FormData();
    for (let i = 0; i < files.length; i++) {
      formData.append('p2p', files[i]);
    }
    const res = axios.post('/', formData, {
      baseURL: server,
      headers: {
        "Content-Type": "multipart/form-data",
      },
      method: "POST",
      data: formData,
      onUploadProgress: progress => {
        const { total, loaded, rate } = progress;
        if (total === undefined || loaded === undefined || rate === undefined) return
        const speedInMbps = Math.round((rate * 8) / 1000000);
        const totalSizeInMB = total / 1000000;
        const loadedSizeInMB = loaded / 1000000;
        const uploadPercentage = (loadedSizeInMB / totalSizeInMB) * 100;
        setUploadPercentage({ rate: speedInMbps, percent: uploadPercentage.toFixed(2) + "%", display: true });
      },
    });
    toast.promise(res, {
      loading: 'Uploading...',
      success: () => {
        setUploadPercentage({ percent: "0%", rate: 0, display: false })
        return `Sucessfully Uploaded`;
      },
      error: 'Something went wrong',
    });
  }

  return (
    <div>
      <Toaster theme='dark' style={{ '--normal-bg': '#2e303a' } as React.CSSProperties} />
      <div className='heading'>P2P Share</div>
      <div className='serverBox'>
        <input type='text' placeholder='Server endpoint' onChange={e => setServer(e.currentTarget.value)} value={server} />
        <button onClick={handlePing}>ping</button>
      </div>
      <div className='uploadBox'>
        <input id='file' type='file' name='p2p' multiple onChange={onSubmit} />
        <label htmlFor='file'>Select files to upload</label>
      </div>
      {
        uploadPercentage.display === true ?
          <div className='progessBox'>
            <div className='progressBar'>
              <div className='progress'>
                <div style={{ width: uploadPercentage.percent }}></div>
              </div>
              <span>{uploadPercentage.percent}</span>
            </div>
            <div className='rate'>↑ {uploadPercentage.rate} Mbps</div>
          </div>
          : null
      }
      {/* <div className='dragParent'> */}
      {/*   <div className='drag'> */}
      {/*     <img src='dropIcon.svg' /> */}
      {/*     <div>Drag and drop</div> */}
      {/*   </div> */}
      {/* </div> */}
    </div>
  )
}

export default App
