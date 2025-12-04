import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { RouterProvider } from "react-router-dom";
import { appRouter } from "./app.router";



function App() {
const queryClient = new QueryClient();

  return (
    <QueryClientProvider client={queryClient}>

      <div className="min-h-screen flex flex-col bg-black">
        <div className="w-full max-w-5xl mx-auto bg-white min-h-screen shadow-sm">
          <RouterProvider router={appRouter}  />

        </div>
      </div>
    </QueryClientProvider>


    // <div className="min-h-screen flex flex-col bg-gray-50">
    //   {/* Top Bar */}
    //   <header className="w-full bg-blue-600 text-white px-4 py-3 flex items-center justify-between shadow-md">
    //     <h1 className="text-xl font-semibold">Mi App</h1>
    //     <Button className="bg-white text-blue-600 hover:bg-gray-200" onClick={() => alert("Logout")}>Logout</Button>
    //   </header>


    //   {/* Content */}
    //   <main className="flex-1 p-4">
    //     {/* Contenido en blanco por ahora */}
    //   </main>
    // </div>
  )

}

export default App
