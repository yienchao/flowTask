export default function Home() {
  return (
    <div className="min-h-screen flex items-center justify-center p-8">
      <div className="text-center">
        <h1 className="text-4xl font-bold mb-4">Welcome to FlowTask</h1>
        <p className="text-xl text-gray-600 dark:text-gray-400 mb-8">
          Manage your tasks with the Eisenhower Matrix
        </p>
        <div className="grid grid-cols-2 gap-4 max-w-2xl mx-auto">
          <div className="p-6 border-2 border-red-500 rounded-lg">
            <h2 className="font-bold text-lg mb-2">Urgent & Important</h2>
            <p className="text-sm text-gray-600 dark:text-gray-400">Do First</p>
          </div>
          <div className="p-6 border-2 border-blue-500 rounded-lg">
            <h2 className="font-bold text-lg mb-2">Not Urgent & Important</h2>
            <p className="text-sm text-gray-600 dark:text-gray-400">Schedule</p>
          </div>
          <div className="p-6 border-2 border-yellow-500 rounded-lg">
            <h2 className="font-bold text-lg mb-2">Urgent & Not Important</h2>
            <p className="text-sm text-gray-600 dark:text-gray-400">Delegate</p>
          </div>
          <div className="p-6 border-2 border-gray-500 rounded-lg">
            <h2 className="font-bold text-lg mb-2">Not Urgent & Not Important</h2>
            <p className="text-sm text-gray-600 dark:text-gray-400">Eliminate</p>
          </div>
        </div>
      </div>
    </div>
  );
}
