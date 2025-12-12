export default function DiagnosticList({ list }: { list: any[] }) {
    if (!list) return null;

    return (
        <div className="bg-white rounded-[16px] shadow-sm p-6 mb-8">
            <h3 className="text-2xl font-bold text-[#072635] mb-6">Diagnostic List</h3>
            <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse">
                    <thead>
                        <tr className="bg-[#F6F7F8] rounded-[24px]">
                            <th className="p-4 text-sm font-bold text-[#072635] rounded-l-[24px]">Problem/Diagnosis</th>
                            <th className="p-4 text-sm font-bold text-[#072635]">Description</th>
                            <th className="p-4 text-sm font-bold text-[#072635] rounded-r-[24px]">Status</th>
                        </tr>
                    </thead>
                    <tbody>
                        {list.map((item, index) => (
                            <tr key={index} className="border-b border-[#F6F7F8] last:border-0 hover:bg-gray-50">
                                <td className="p-4 text-sm text-[#072635]">{item.name}</td>
                                <td className="p-4 text-sm text-[#072635]">{item.description}</td>
                                <td className="p-4 text-sm text-[#072635]">{item.status}</td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    );
}
