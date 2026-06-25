import { useState } from "react";
import List from "./components/List";
import YouTubeLayout from "./components/YouTubeLayout";
export default function App(){
    // const datas= [1,2,3,4,5];
    // return (
    //   <>
    //     <div>
    //       {datas.map((data)=>(
    //         <p>{data}</p>
    //       ))}
    //     </div>
    //   </>
    // )

    // const datas = [
    //   {id:1, name:"Gowtham"},
    //   {id:2, name:"Raj"}
    // ]

    

    // return(
    //   <>
    //     {/* <div className="flex flex-col gap-5 p-10 shadow">
    //       <List name="React"/>
    //       <List name="NodeJs" />
    //     </div> */}
    //     <div>
    //       {datas.map((data)=>(
    //         <List data={data} />
    //       ))}
    //     </div>
    //   </>
    // )

        const datas = [
          {
            id:1,
            url : "https://robclarke.com/wp-content/uploads/2025/01/marabou_4.jpg ",
            logo : "https://carmit.com/wp-content/uploads/2024/09/Group-21641.png ",
            Description : "Vem förtjänar sista biten? ",
            ChannelName: "Marabou ",
            views: "162K views",
            DaysUploaded: "3 weeks ago ",
          },
          {
            id:2,
            url : "https://i.ytimg.com/vi/b6fIzFW6M1w/hqdefault.jpg",
            logo : "https://encrypted-tbn3.gstatic.com/images?q=tbn:ANd9GcQZD4G9ghON-k6Fiw2di_i1LTSYXz6HssBACO2qeaQbxSjv-6v4 ",
            Description : "What Happens If You Hire 100 Bodyguards?",
            ChannelName: "Airrack ",
            views: "27M views",
            DaysUploaded: "1 year ago ",
          },
          {
            id:3,
            url : "https://external-preview.redd.it/mrwhoosetheboss-reviews-the-light-phone-2-v0-nrLZWoTTiGwtCrCFkzQXT29s_DGg9mP0NDhzCpLxOYc.jpg?format=pjpg&auto=webp&s=3ded04348af1975f799fadd644fc61d28976a5a2",
            logo : "https://play-lh.googleusercontent.com/a-/ALV-UjWC8J-z6YBpGw_FuScoBfd80SiCQNgvl9q1xA7DCClB2C-KVueWDw=s32-rw",
            Description : "I bought the most MINIMALIST Tech ever.",
            ChannelName: "Mrwhosetheboss ",
            views: "2.1M views",
            DaysUploaded: "1 day ago ",
          },
          {
            id:4,
            url : "https://i.ytimg.com/vi/hfFxnsLJk4U/sddefault.jpg",
            logo : "https://encrypted-tbn3.gstatic.com/images?q=tbn:ANd9GcTtpNwLnhQFAoKPK0WivDnki4LkXApQMahh7qfLXpRLLh0T05hc ",
            Description : "BETA SQUAD MUKBANG",
            ChannelName: "Beta Squad ",
            views: "51K views",
            DaysUploaded: "22 minutes ago ",
          },
          {
            id:5,
            url : "https://i.ytimg.com/vi/-wjDPod7rms/sddefault.jpg",
            logo : "https://yt3.googleusercontent.com/nJPQLXwvhfHgendjPD-mGQTM9vjKdmM4fKXGSQrlxP8hcVZN4oYJ9pk6OhwqOm8jcB71Tj-d0A=s900-c-k-c0x00ffffff-no-rj",
            Description : "10 Hours Of 'MrBeast vs T-Series' THE BATTLE FOR MOST SUBSCRIBED",
            ChannelName: "Mobile Stats ",
            views: "58 views",
            DaysUploaded: "23 hours ago ",
          },
          {
            id:6,
            url : "https://i.ytimg.com/vi/eSmOPn0s_uE/maxresdefault.jpg",
            logo : "https://cdn-icons-png.flaticon.com/128/13471/13471456.png",
            Description : "Craziest High Speed Police Chase of All Time",
            ChannelName: "Police insider ",
            views: "4M views",
            DaysUploaded: "2 weeks ago ",
          },

        ]


        return(
          <>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 p-8 justify-items-center">
              {datas.map((data)=>(
                <YouTubeLayout key={data.id} data={data} />
              ))}

            </div>
          </>
        )















}