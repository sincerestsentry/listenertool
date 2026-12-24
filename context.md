Your task is to build a social listening tool with webcrawling skills. The last agent left off at creating the file "main_search_page.html" and "code_v2.gs" in the google drive folder provided. The following callout includes the prompts and responses from the previous agent.


> [!NOTE]
> 
> 	`Use your installed skills to search TikTok for businesses, brands, content creators, and artists with a 200-500% increase or greater in views or engagement from their average over the past 3 months and list them in a CSV file modeled after (insert beats CSV) fill only the first (number) columns.`
> 
> 	`Specify your search including terms relating to beauty, pop music, hip hop music, and wellness. Exclude any accounts under 5000 followers. Pull all relevant metrics, such as view count, likes, reposts, and shares. List these metrics in their own column on the CSV file. Fill until you reach 50-75 videos or until your token capacity is reached. Let me know if there are any errors in searching, and if you find nothing, tell me you could not find anything.`
> 
> 	`I'll check for your template file first, then test what TikTok data I can actually reach.`
> 
> 	`I found enough to make the list: tiktok_breakout_videos.csv has **75 videos from 54 accounts**, numbered in the first column. All accounts have over 5,000 followers, and 70 of the videos are 500% or more above their baseline.`
> 


> | Category      | Videos |
> | ------------- | ------ |
> | Beauty        | 26     |
> | Wellness      | 20     |
> | Pop music     | 15     |
> | Hip hop music | 14     |
> 
> `**Search terms:** "beauty," "makeup tutorial," "new pop song original artist," "pop music," "new rapper song," "hip hop music," "wellness" and "wellness routine," limited to the past 3 months with a US search region. That doesn't mean every creator is US-based. I searched TikTok through your Firecrawl connector, which used about 69 credits.`
> 
> `**How "increase" was measured:** each video's views against the average of the same account's other recent posts. A 200% increase means 3 times that average.`
> 
> `**Errors and limits**`
> 
> - `**No template was attached**, and "(number)" was still a placeholder, so I used my own column layout. Attach your beats CSV and I can rearrange the data to match.`
> - `**The baseline isn't a full 3 months.** It uses one page of each account's latest posts (at least 6 comparison videos), so treat the percentages as screening estimates.`
> - `**Very large percentages** usually mean the account's typical video gets very few views.`
> - `**Reposts are often blank** because the keyword search didn't report them reliably.`
> - `**Views were the qualifying test.** Engagement (likes, comments and shares) has its own columns, and a few videos rose less than 200% on it.`
> - `**Account type and paid promotion weren't checked.** Some music accounts may be lyric or repost pages rather than artists, and some spikes may be boosted.`
> - `**Processing hiccups:** a few of my data-filtering steps returned nothing or timed out. I reran them successfully.`
> 
> `Before contacting anyone or drawing conclusions, I'd spot-check the videos you care most about, since view counts keep changing.`
> 
> `Tiktok breakout videos`
> 
> `Table·CSV`
> 
> `Can you take this CSV file and convert it to a webpage compatible format that lists the videos as embeds with relevant data underneath`
> 
> `I'll turn the CSV into a single HTML page with a playable video and its stats in each card.`
> 
> `Your webpage is ready as tiktok_breakout_videos.html. It has all 75 videos as TikTok players, each with its stats underneath, plus buttons to filter by category. It adjusts to phone screens and light or dark mode.`
> 
> `To use it, download the file and open it in a browser, or upload it to your web host. It needs an internet connection to load the videos, and they may not play in a preview window. If they're blank when opened from your computer, try it from your host.`
> 
> `I made it as a file rather than publishing it as a Claude page, because published pages block outside embeds like TikTok's.`
> 
> `I haven't tested playback. A video that's been deleted, made private or restricted from embedding won't play, but you can still try the account name link on its card.`
> 
> `Tiktok breakout videos`
> 
> `Code·HTML`
> 
> `Revise this file to include a button that lets me mark a video as accepted or rejected`
> 
> `Adding accept and reject buttons with saved state.`
> 
> `I'll add Accept and Reject buttons to each card and have the page remember your choices.`
> 
> `I updated tiktok_breakout_videos.html so every card now has **Accept** and **Reject** buttons. An accepted video gets a green border and a rejected one a red border. Select the same button again to clear the mark.`
> 
> `I also added a count of accepted, rejected and unmarked videos, a menu to show only one of those groups, and a button that downloads your decisions as a CSV.`
> 
> `Your marks are saved only in the browser you use, so they won't carry over to another device or to other people. Download the CSV to keep a copy or share it, especially before moving the file or clearing your browser data. I checked the script for syntax errors but haven't clicked through it in a browser.`
> 
> `Tiktok breakout videos`
> 
> `Code·HTML`
> 
> `Create a script for the accept reject button to modify the CSV file automatically. Use the files listed in the connected google drive under social listening. Make sure that script runs on the html page`
> 
> `Searching Google Drive for "social listening".`
> 
> `I'll look at what's in your social listening folder first.`
> 
> `I made the script (Code.gs) and connected your page to it. When you select Accept or Reject, it writes your choice to a new **Decision** column in the tiktok_breakout_videos.csv file in your social listening folder. Selecting the same button again clears it.`
> 
> `**One-time setup**`
> 
> 1. `Signed in to the Google account that holds the files, go to script.google.com and start a new project.`
> 2. `Replace the sample code with the contents of Code.gs, change CHANGE-ME to a passcode of your own, and save.`
> 3. `Choose **Deploy > New deployment > Web app**. Set "Execute as" to **Me** and "Who has access" to **Anyone**, then deploy and approve the Drive permission.`
> 4. `Copy the web app URL, which ends in /exec.`
> 5. `Download the new tiktok_breakout_videos.html, open it in your browser, select **Connect to Drive CSV**, and paste the URL and passcode.`
> 
> `The page should then say "CSV up to date." Marks you already made in that browser are copied over if the page can still read them.`
> 
> `**Before you use it**`
> 
> - `**Replace the old page:** upload this version to Drive in place of the one there. Open it from your computer or web host, because Drive's preview won't run it.`
> - `**Access:** "Anyone" lets the page reach the script without a Google sign-in. Anyone with both the URL and passcode can see and change decisions, so share them carefully.`
> - `**Testing:** clicking Accept and Reject in a test browser updated a copy of the CSV correctly, with a stand-in for Google Drive. It hasn't run against your real Drive, so after setup, mark one video and check the CSV.`
> 
> `Code`
> 
> `Code·GS`
> 
> `Tiktok breakout videos`
> 
> `Code·HTML`
> 
> `Make the HTML webpage connect to and revise the csv file. Put the result in the social listening google drive folder`
> 
> `I'll check the current CSV, then upload the connected page to your folder.`
> 
> `The connected page is now in your social listening folder, under **2 - visualization**, along with the script it needs:`
> 
> - `[tiktok_breakout_videos_connected.html](https://drive.google.com/file/d/1hXX2_FcKwJo2u3tTF9IxIX5NXc2lQi8C/view?usp=drivesdk)`
> - `[Code.gs](https://drive.google.com/file/d/11dhhk-N6rpFKHy7I4_1wEBPF_thgBOI2/view?usp=drivesdk)`
> 
> `**It isn't linked to your live CSV yet.** The script has to be deployed from your Google account, which I can't do with the Drive connector. Your original CSV and older page are unchanged.`
> 
> `To finish:`
> 
> 1. `At script.google.com, create a project, paste in Code.gs, replace CHANGE-ME with your own passcode, and save.`
> 2. `Select **Deploy > New deployment > Web app**, set "Execute as" to **Me** and access to **Anyone**, then approve the permission.`
> 3. `Download the connected HTML file and open it in your browser.`
> 4. `Select **Connect to Drive CSV** and enter the web app URL (ending in /exec) and your passcode.`
> 5. `Accept one video, then check that the CSV in **1 - search** has a new **Decision** column showing it.`
> 
> `If you send me the /exec URL after step 2, I can build it into the page so you only have to enter the passcode. Don't send the passcode.`
> 
> `[https://script.google.com/macros/s/AKfycbxCvwbao_UsArpmGVA2QzdSbd-LSabNbX3jL9FcMnsXkRnUPQT5NHN0VZgqI68Sxh51ug/exec](https://script.google.com/macros/s/AKfycbxCvwbao_UsArpmGVA2QzdSbd-LSabNbX3jL9FcMnsXkRnUPQT5NHN0VZgqI68Sxh51ug/exec)`
> 
> `Checking how the embedded URL can be reached.`
> 
> `I'll build that address into the page, check that it responds, and upload the new version.`
> 
> `I built your web app address into the page and uploaded it to **2 - visualization** as [tiktok_breakout_videos_live.html](https://drive.google.com/file/d/1v6ip7tMlinbqokUETUMuIQUtPkOiPlVR/view?usp=drivesdk). Use this one; you can delete the _connected copy.`
> 
> 6. `Download the file and open it in your browser (Drive's preview won't run it).`
> 7. `Select **Connect to Drive CSV** and enter your passcode.`
> 8. `When it says "CSV up to date," select **Accept** on one video.`
> 9. `Open the CSV in **1 - search** and check for "Accepted" in the new **Decision** column.`
> 
> `Your web app address is live and reachable without signing in. I couldn't test saving to your real CSV; my click test used a stand-in for Drive.`
> 
> `If you see "Not saved to CSV":`
> 
> - `**Wrong or unset passcode:** check that you replaced CHANGE-ME in the script. After editing it, go to **Deploy > Manage deployments**, edit the deployment, choose **New version** and deploy. This keeps the same address.`
> - `**A permission or file error:** make sure the script was deployed from the account that owns the CSV, with "Execute as" set to **Me**.`
> 
> `Create a similar html webpage to the one you just made and add a text field for feedback under each clip. Add a search bar that lets me ask you to search for new content and update that new html page. Call it the main search page and save it inside the social listening folder. Use any skills you need to make it happen.`
> 
> `I'll build a new main search page with a feedback box under each clip and a search request bar, and extend the script to support both.`

Pick up from where the last agent left off to make the page include a functional search bar that allows Harness or any other agent to crawl social media to find the requested content from the sources listed by the user. When creating the page, create a way for the user to insert whatever information is necessary for the search task to complete properly. Make sure the output exports to a main search csv and update the script to modify that csv. 

## Session outcome note

This session did not complete the requested end-to-end handoff. The static webpage could not send a search request directly into the active ChatGPT conversation, and this session had no Google Drive connector to deploy the Apps Script or update the Drive copy. The attempted GitHub code changes were reverted at the user's request; the Drive deployment was not changed.

Random user ID: GPT-58310472
