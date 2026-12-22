
import Robot from "../../../../assets/Robot.png";

export default function BottomNewsletter() {
    return (
        <section className="my-8 flex min-h-[200px] max-w-full flex-col items-center rounded-xl bg-[#f8f5ff] px-5 sm:flex-row sm:gap-6 sm:px-8  lg:gap-15 lg:px-12">

            {/* Robot Illustration */}
            <div className="flex  shrink-0 items-center justify-start ">
                <img
                    src={Robot}
                    alt="Robot holding an envelope"
                    className="px-8 h-[85%] w-[125%] "
                />
            </div>

            {/* Newsletter Content */}
            <div className="flex min-w-0 flex-1 flex-col justify-center">
                <h2 className="mb-1 text-xl font-bold text-[#15182b]">
                    Never miss an update
                </h2>

                <p className="mb-3 text-sm leading-5 text-gray-600">
                    Join thousands of developers and API enthusiasts.
                </p>

                {/* Email Form - UI Only */}
                <form
                    onSubmit={(e) => e.preventDefault()}
                    className="flex w-full max-w-[400px] flex-col gap-4 sm:flex-row "
                >
                    <input
                        type="email"
                        placeholder="Enter your email"
                        aria-label="Email address"
                        className="h-9 min-w-0 flex-1 rounded-md border border-gray-500 bg-white px-4 text-sm py-5 outline-none focus:border-[#5032d4]"
                    />

                    <button
                        type="submit"
                        className="h-11 shrink-0 rounded-md bg-[#5032d4] px-6 text-sm   font-semibold text-white transition hover:bg-[#4024b8]"
                    >
                        Subscribe
                    </button>
                </form>
            </div>

        </section>
    );
}
