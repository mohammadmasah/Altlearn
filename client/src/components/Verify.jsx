function Verify() {
    return (
        <main className="flex min-h-screen items-center justify-center px-4 ">
            <div className="w-full max-w-md transform overflow-hidden rounded-2xl bg-white p-8 text-center shadow-xl border border-slate-200 transition-all dark:bg-gray-800 dark:border-neutral-700 md:p-10">

                <div className="mt-6">
                    <h2 className="text-2xl font-bold tracking-tight text-slate-900 dark:text-slate-50">
                        Registration Successful!
                    </h2>
                    <p className="mt-4 text-sm leading-6 text-slate-600 dark:text-neutral-400">
                        Thank you for signing up. Please wait for <span className="font-semibold text-blue-600 dark:text-blue-400">admin approval</span> before you can log in to your account.
                    </p>
                </div>

                <div className="mt-8">
                    <a 
                        href="/home" 
                        className="inline-flex w-full items-center justify-center rounded-md bg-blue-600 px-4 py-2.5 text-sm font-semibold text-white shadow-sm hover:bg-blue-700 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600 transition-all active:scale-[0.98]"
                    >
                        Back Home
                    </a>
                </div>

                <div className="mt-6 text-xs text-slate-400 dark:text-neutral-500">
                    You will receive an email once your request is reviewed.
                </div>

            </div>
        </main>
    );
}

export default Verify;