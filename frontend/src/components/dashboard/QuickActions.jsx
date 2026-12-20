import Button from "@/components/ui/Button";

function QuickActions() {

    return (

        <div className="bg-white rounded-2xl shadow-sm p-6">

            <h2 className="text-xl font-bold mb-6">

                Quick Actions

            </h2>

            <div className="grid grid-cols-2 gap-4">

                <Button>

                    Add Staff

                </Button>

                <Button variant="secondary">

                    View Reports

                </Button>

                <Button variant="success">

                    Export Data

                </Button>

                <Button variant="danger">

                    Emergency Cases

                </Button>

            </div>

        </div>

    );

}

export default QuickActions;