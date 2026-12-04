
function ProcessingLoader({ message = "Processing your request..." }){
    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-[2px]">
            <div className="flex w-[90%] max-w-sm flex-col items-center gap-4 rounded-xl bg-white p-8 shadow-xl">

                <div className="h-12 w-12 animate-spin rounded-full border-4 border-neutral-200 border-t-black" />

                <div className="text-center">
                    <h2 className="text-lg font-semibold text-neutral-900">
                        Please wait
                    </h2>

                    <p className="mt-1 text-sm text-neutral-500">
                        {message}
                    </p>
                </div>

            </div>
        </div>
    )

}
export default ProcessingLoader;