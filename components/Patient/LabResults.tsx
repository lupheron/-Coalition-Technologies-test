import FileDownloadOutlinedIcon from '@mui/icons-material/FileDownloadOutlined';

export default function LabResults({ results }: { results: string[] }) {
    if (!results) return null;

    return (
        <div className="bg-white rounded-[16px] shadow-sm p-6">
            <h3 className="text-2xl font-bold text-[#072635] mb-6">Lab Results</h3>
            <div className="space-y-4 max-h-[250px] overflow-y-auto custom-scrollbar pr-2">
                {results.map((result, index) => (
                    <div key={index} className="flex items-center justify-between p-3 hover:bg-[#F6F7F8] cursor-pointer transition-colors rounded-[5px]">
                        <span className="text-sm text-[#072635]">{result}</span>
                        <FileDownloadOutlinedIcon fontSize="small" className="text-[#072635]" />
                    </div>
                ))}
            </div>
        </div>
    );
}

