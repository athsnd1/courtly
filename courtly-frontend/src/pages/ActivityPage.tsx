import getActivities from "@/api/getActivities";
import Breadcrumb from "@/components/Breadcrumb";
import PageInfo from "@/components/PageInfo";
import { useQuery } from "@tanstack/react-query";
import { useEffect } from "react";
import toast from "react-hot-toast";
import LoadingPage from "./LoadingPage";
import ErrorPage from "./ErrorPage";
import DataTable from "@/components/DataTable";
import { activitiesColumns } from "@/components/tables/activities-columns";
import NoCases from "@/components/NoCases";
import NotSubbed from "@/components/NotSubbed";
import { useSubscription } from "@/hooks/useSubscription";


export default function ActivityPage() {

  const {
    data: subscription,
    isPending: isSubPending,
    isError: isSubError,
    error: subError
  } = useSubscription();

  const { data: activities, isPending: acPending, isError: isAcError, error: acError } = useQuery({
    queryKey: ["activities"],
    queryFn: getActivities
  });

  const isPro = subscription?.orgPlan === "PRO" &&
                subscription?.orgPlanStatus === "ACTIVE";

  useEffect(() => {
    if ( isPro && isAcError && acError || isSubError && subError) {
      toast.error( acError?.message || 'Something went wrong!');
    }

  }, [isAcError, acError, isSubError, subError, isPro]);

  if ( acPending || isSubPending) {
    return <LoadingPage />;
  }

  if (isSubError) {
    return <ErrorPage />
  }


  return (
    <div className="w-full h-full mb-50 pb-100">

      <Breadcrumb firstPage="Dashboard" secondPage="Activity"/>

      <PageInfo page_name="Activity" page_summary="Keep up with recent actions."/>

      <div className="w-full h-full">
        
        <div className="mt-6 bg-cards w-full max-h-[500px] overflow-y-auto border-1 border-border rounded-md p-4">

          <div className="font-sora text-navy mb-4">Recent Activity</div>

          {!isPro ? <NotSubbed /> :
          activities?.events ? <DataTable columns={activitiesColumns} data={activities?.events}/> :
            <div className="w-full h-max p-4 bg-cards border-1 border-border rounded-md mt-4"> 
              <NoCases textToShow="No activities to report yet"/>
            </div> }
          
        </div>

      </div>

    </div>
  )
}
