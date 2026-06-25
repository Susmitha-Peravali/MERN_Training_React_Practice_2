// export default function YouTubeLayout({ data }) {
//   return (
//     <div className="flex gap-5">
//       <div className="flex flex-col gap-4 p-10 items-center justify-center">
//         <img
//           src={data.url}
//           alt="thumbnail"
//           className="w-80 h-48 object-cover rounded-lg"
//         />
//         <div className="flex gap-4 w-80 h-25">
//           <img
//             src={data.logo}
//             alt="thumbnail"
//             className="w-8 h-8 object-cover rounded-lg "
//           />
//           <div className="flex flex-col ">
//             <p className="text-l font-bold">{data.Description}</p>
//             <p>{data.ChannelName}</p>
//             <div className="flex gap-2 items-center">
//               <p>{data.views} </p>
//               <p className="font-black text-xl items-center">.</p>
//               <p>{data.DaysUploaded}</p>
//             </div>
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// }

export default function YouTubeLayout({ data }) {
  return (
    <div className="w-100 h-80 mt-5">
      <img
        src={data.url}
        alt="thumbnail"
        className="w-full h-55 object-cover rounded-xl"
      />

      <div className="flex gap-3 mt-3">
        <img
          src={data.logo}
          alt="logo"
          className="w-10 h-10 rounded-full object-cover"
        />

        <div>
          <h3 className="font-semibold text-sm line-clamp-2">
            {data.Description}
          </h3>

          <p className="text-gray-600 text-sm">{data.ChannelName}</p>

          <div className="flex gap-2 text-gray-600 text-sm">
            <p>{data.views}</p>
            <span>•</span>
            <p>{data.DaysUploaded}</p>
          </div>
        </div>
      </div>
    </div>
  );
}
