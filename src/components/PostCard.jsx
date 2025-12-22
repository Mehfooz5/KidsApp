export default function PostCard({ name, time, text, image }) {
  return (
    <div className="bg-white mb-3">
      {/* Header */}
      <div className="px-4 py-3">
        <p className="font-medium">{name}</p>
        <p className="text-xs text-gray-400">{time}</p>
      </div>



      {/* Image */}
      {image  && (
        <div className="h-56 bg-gray-200 flex items-center justify-center">
          <img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSNubLmqdOK9pZWU-2IiD20cuSIdUUDi9-NvQ&s"  alt="" />
          <span className="text-gray-400 text-sm">Image</span>
        </div>
      )}

      {/* Text */}
      {text && (
        <p className="px-4 py-3 text-sm text-gray-800 leading-relaxed">
          {text}
        </p>
      )}

      {/* Actions */}
      <div className="flex justify-around border-t py-3 text-sm text-gray-600">
        <span>Like</span>
        <span>Comment</span>
        <span>Share</span>
      </div>
    </div>
  );
}
