import { ZegoUIKitPrebuilt } from '@zegocloud/zego-uikit-prebuilt';
import React from 'react'
import { useParams } from 'react-router-dom';

function VideoRoom() {
  let{roomId}=useParams()
  const myMeeting=async (element)=>{
    const appID=1831718085;
    const serverSecret="6f846adbcf3c03de24c5ba9d5e6628c7";
    const kitToken=ZegoUIKitPrebuilt.generateKitTokenForTest(appID,serverSecret,roomId,Date.now().toString(),"ankit birla")
    const zp=ZegoUIKitPrebuilt.create(kitToken);
    zp.joinRoom({
      container:element,
      shareLinks:[
        {
          name:'copy link',
          url:`http://localhost:5173/room/${roomId}`,
          


        },
      ],
      scenario:{
        mode:ZegoUIKitPrebuilt.OneONoneCall,
      },

    })
  }

  return (
    <div>
      <div ref={myMeeting}/>
      
    </div>
  )
}

export default VideoRoom
