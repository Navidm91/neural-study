import FlowEditorPage from "@/components/flow-editor/FlowEditorPage";

export default async function FlowPage({
  params,
}: {
  params: Promise<{ flowId: string }>;
}) {
  const { flowId } = await params;

  return <FlowEditorPage flowId={flowId} />;
}
