import { api } from "@/lib/api";
import { type QueryClient } from "@tanstack/react-query";

  
export default async function handleSubscribe(queryClient: QueryClient) {


    try {
      const response = await api.post(`/payments/subscribe`);

      window.open(response.data.authorizationUrl, "_blank", "noopener,noreferrer");
      await queryClient.invalidateQueries({
        queryKey: ["subscription"]
      });
    } catch (error) {
        console.error(error);
    }
}